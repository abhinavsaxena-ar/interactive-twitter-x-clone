'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { Post, User } from './types'
import { seedPosts, seedUsers } from './seed'

const USERS_KEY = 'chirp.users.v1'
const POSTS_KEY = 'chirp.posts.v1'
const SESSION_KEY = 'chirp.session.v1'

type StoreValue = {
  ready: boolean
  currentUser: User | null
  users: User[]
  posts: Post[]
  signup: (input: {
    name: string
    handle: string
    password: string
  }) => { ok: boolean; error?: string }
  login: (input: {
    handle: string
    password: string
  }) => { ok: boolean; error?: string }
  logout: () => void
  getUser: (id: string) => User | undefined
  getUserByHandle: (handle: string) => User | undefined
  addPost: (input: {
    text: string
    image?: string
    parentId?: string | null
  }) => Post | null
  toggleLike: (postId: string) => void
  toggleRepost: (postId: string) => void
  getReplies: (postId: string) => Post[]
  replyCount: (postId: string) => number
  updateBio: (bio: string) => void
}

const StoreContext = createContext<StoreValue | null>(null)

const AVATAR_COLORS = [
  'oklch(0.58 0.21 252)',
  'oklch(0.72 0.18 38)',
  'oklch(0.62 0.16 155)',
  'oklch(0.62 0.23 18)',
  'oklch(0.5 0.16 300)',
  'oklch(0.65 0.17 200)',
]

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`
}

/** Simple deterministic encoding — not cryptographic, but prevents
 *  raw passwords from being readable at a glance in localStorage. */
function hashPassword(plain: string): string {
  return btoa(encodeURIComponent(plain))
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [users, setUsers] = useState<User[]>(seedUsers)
  const [posts, setPosts] = useState<Post[]>(seedPosts)
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)

  // Hydrate from localStorage once.
  useEffect(() => {
    try {
      const u = localStorage.getItem(USERS_KEY)
      const p = localStorage.getItem(POSTS_KEY)
      const s = localStorage.getItem(SESSION_KEY)
      if (u) setUsers(JSON.parse(u))
      if (p) setPosts(JSON.parse(p))
      if (s) setCurrentUserId(JSON.parse(s))
    } catch {
      // ignore corrupt storage
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users, ready])
  useEffect(() => {
    if (ready) localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
  }, [posts, ready])
  useEffect(() => {
    if (ready) localStorage.setItem(SESSION_KEY, JSON.stringify(currentUserId))
  }, [currentUserId, ready])

  const getUser = useCallback(
    (id: string) => users.find((u) => u.id === id),
    [users],
  )
  const getUserByHandle = useCallback(
    (handle: string) =>
      users.find((u) => u.handle.toLowerCase() === handle.toLowerCase()),
    [users],
  )

  const signup: StoreValue['signup'] = useCallback(
    ({ name, handle, password }) => {
      const cleanHandle = handle.trim().replace(/^@/, '').toLowerCase()
      if (!name.trim() || !cleanHandle || !password)
        return { ok: false, error: 'Please fill in every field.' }
      if (cleanHandle.length < 3)
        return { ok: false, error: 'Handle must be at least 3 characters.' }
      if (users.some((u) => u.handle.toLowerCase() === cleanHandle))
        return { ok: false, error: 'That handle is already taken.' }

      const newUser: User = {
        id: uid('u'),
        name: name.trim(),
        handle: cleanHandle,
        bio: 'New here and ready to chirp.',
        avatarColor: AVATAR_COLORS[users.length % AVATAR_COLORS.length],
        password: hashPassword(password),
      }
      setUsers((prev) => [...prev, newUser])
      setCurrentUserId(newUser.id)
      return { ok: true }
    },
    [users],
  )

  const login: StoreValue['login'] = useCallback(
    ({ handle, password }) => {
      const cleanHandle = handle.trim().replace(/^@/, '').toLowerCase()
      const user = users.find((u) => u.handle.toLowerCase() === cleanHandle)
      if (!user) return { ok: false, error: 'No account with that handle.' }
      // Support both hashed passwords and legacy plain-text passwords
      // (for seed accounts that may have been stored before this change).
      const hashed = hashPassword(password)
      if (user.password !== hashed && user.password !== password)
        return { ok: false, error: 'Incorrect password.' }
      setCurrentUserId(user.id)
      return { ok: true }
    },
    [users],
  )

  const logout = useCallback(() => setCurrentUserId(null), [])

  const addPost: StoreValue['addPost'] = useCallback(
    ({ text, image, parentId = null }) => {
      if (!currentUserId) return null
      const trimmed = text.trim()
      if (!trimmed && !image) return null
      const post: Post = {
        id: uid('p'),
        authorId: currentUserId,
        text: trimmed,
        image,
        createdAt: Date.now(),
        likedBy: [],
        repostedBy: [],
        parentId,
      }
      setPosts((prev) => [post, ...prev])
      return post
    },
    [currentUserId],
  )

  const toggleLike = useCallback(
    (postId: string) => {
      if (!currentUserId) return
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p
          const liked = p.likedBy.includes(currentUserId)
          return {
            ...p,
            likedBy: liked
              ? p.likedBy.filter((id) => id !== currentUserId)
              : [...p.likedBy, currentUserId],
          }
        }),
      )
    },
    [currentUserId],
  )

  const toggleRepost = useCallback(
    (postId: string) => {
      if (!currentUserId) return
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p
          const reposted = p.repostedBy.includes(currentUserId)
          return {
            ...p,
            repostedBy: reposted
              ? p.repostedBy.filter((id) => id !== currentUserId)
              : [...p.repostedBy, currentUserId],
          }
        }),
      )
    },
    [currentUserId],
  )

  const getReplies = useCallback(
    (postId: string) =>
      posts
        .filter((p) => p.parentId === postId)
        .sort((a, b) => a.createdAt - b.createdAt),
    [posts],
  )

  const replyCount = useCallback(
    (postId: string) => posts.filter((p) => p.parentId === postId).length,
    [posts],
  )

  const updateBio = useCallback(
    (bio: string) => {
      if (!currentUserId) return
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUserId ? { ...u, bio: bio.trim() } : u)),
      )
    },
    [currentUserId],
  )

  const currentUser = currentUserId
    ? users.find((u) => u.id === currentUserId) ?? null
    : null

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      currentUser,
      users,
      posts,
      signup,
      login,
      logout,
      getUser,
      getUserByHandle,
      addPost,
      toggleLike,
      toggleRepost,
      getReplies,
      replyCount,
      updateBio,
    }),
    [
      ready,
      currentUser,
      users,
      posts,
      signup,
      login,
      logout,
      getUser,
      getUserByHandle,
      addPost,
      toggleLike,
      toggleRepost,
      getReplies,
      replyCount,
      updateBio,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
