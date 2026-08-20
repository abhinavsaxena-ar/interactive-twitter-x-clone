import type { Post, User } from './types'

const HOUR = 1000 * 60 * 60

export const seedUsers: User[] = [
  {
    id: 'u_ava',
    name: 'abhi',
    handle: 'abhi',
    bio: 'Frontend witch ✨ shipping pixels and chaos. she/her',
    avatarColor: 'oklch(0.58 0.21 252)',
    // Encoded with btoa(encodeURIComponent('2334')) — same as store hashPassword()
    password: btoa(encodeURIComponent('2334')),
  },
  {
    id: 'u_max',
    name: 'Max Volt',
    handle: 'maxvolt',
    bio: 'Building robots that build robots. Coffee maximalist.',
    avatarColor: 'oklch(0.72 0.18 38)',
  },
  {
    id: 'u_juno',
    name: 'Juno Park',
    handle: 'junopark',
    bio: 'Designer. Dog parent. Professional overthinker.',
    avatarColor: 'oklch(0.62 0.16 155)',
  },
  {
    id: 'u_remy',
    name: 'Remy Field',
    handle: 'remyfield',
    bio: 'Telling stories one tiny thread at a time.',
    avatarColor: 'oklch(0.62 0.23 18)',
  },
  {
    id: 'u_nova',
    name: 'Nova Reyes',
    handle: 'novareyes',
    bio: 'Astrophotographer. The sky is the feed.',
    avatarColor: 'oklch(0.5 0.16 300)',
  },
]

export const seedPosts: Post[] = [
  {
    id: 'p1',
    authorId: 'u_ava',
    text: 'just rewrote our entire animation system in one afternoon and now everything bounces. zero regrets. 🪀',
    createdAt: Date.now() - HOUR * 0.4,
    likedBy: ['u_max', 'u_juno', 'u_remy'],
    repostedBy: ['u_juno'],
    parentId: null,
  },
  {
    id: 'p2',
    authorId: 'u_nova',
    text: 'caught the city glowing tonight. some skylines just hit different when the neon kicks in.',
    image: '/posts/neon-city.png',
    createdAt: Date.now() - HOUR * 1.2,
    likedBy: ['u_ava', 'u_juno', 'u_remy', 'u_max'],
    repostedBy: ['u_ava', 'u_max'],
    parentId: null,
  },
  {
    id: 'p3',
    authorId: 'u_juno',
    text: 'my coworker brought their corgi to the studio and productivity is officially down 1000% (worth it)',
    image: '/posts/corgi.png',
    createdAt: Date.now() - HOUR * 2.5,
    likedBy: ['u_ava', 'u_remy'],
    repostedBy: [],
    parentId: null,
  },
  {
    id: 'p4',
    authorId: 'u_max',
    text: 'hot take: the best debugging tool is a walk around the block. fixed three bugs in my head before I sat back down.',
    createdAt: Date.now() - HOUR * 3.1,
    likedBy: ['u_juno'],
    repostedBy: [],
    parentId: null,
  },
  {
    id: 'p5',
    authorId: 'u_remy',
    text: 'latte art update: I made something that is technically a leaf and emotionally a blob. growth.',
    image: '/posts/latte.png',
    createdAt: Date.now() - HOUR * 4.4,
    likedBy: ['u_ava', 'u_max', 'u_nova'],
    repostedBy: ['u_nova'],
    parentId: null,
  },
  {
    id: 'p6',
    authorId: 'u_ava',
    text: 'finally finished my desk setup. the RGB is non-negotiable, my code runs faster when it glows.',
    image: '/posts/setup.png',
    createdAt: Date.now() - HOUR * 6,
    likedBy: ['u_max', 'u_juno', 'u_remy', 'u_nova'],
    repostedBy: ['u_remy'],
    parentId: null,
  },
  // replies
  {
    id: 'r1',
    authorId: 'u_max',
    text: 'okay but does it bounce on mobile too or are we lying to ourselves again',
    createdAt: Date.now() - HOUR * 0.3,
    likedBy: ['u_ava'],
    repostedBy: [],
    parentId: 'p1',
  },
  {
    id: 'r2',
    authorId: 'u_ava',
    text: '@maxvolt it bounces on a smart fridge if I want it to',
    createdAt: Date.now() - HOUR * 0.2,
    likedBy: ['u_max', 'u_juno'],
    repostedBy: [],
    parentId: 'p1',
  },
  {
    id: 'r3',
    authorId: 'u_juno',
    text: 'the neon teal is doing something to my brain. saving this immediately.',
    createdAt: Date.now() - HOUR * 1,
    likedBy: ['u_nova'],
    repostedBy: [],
    parentId: 'p2',
  },
]

export const trends = [
  { topic: 'Technology', tag: '#NeonUI', posts: '48.2K posts' },
  { topic: 'Trending', tag: '#bounceEverything', posts: '21.7K posts' },
  { topic: 'Pets', tag: '#StudioCorgi', posts: '12.1K posts' },
  { topic: 'Coffee', tag: '#LatteArtFail', posts: '8,904 posts' },
  { topic: 'Space', tag: '#SkylineGlow', posts: '6,455 posts' },
]
