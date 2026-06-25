export type User = {
  id: string
  name: string
  handle: string
  bio: string
  avatarColor: string
  // Only present for accounts created locally (never expose elsewhere).
  password?: string
}

export type Post = {
  id: string
  authorId: string
  text: string
  image?: string
  createdAt: number
  likedBy: string[]
  repostedBy: string[]
  parentId: string | null
}
