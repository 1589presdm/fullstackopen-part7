import { create } from 'zustand'
import blogService from './services/blogs'

const useBlogsStore = create((set, get) => ({
  blogs: [],
  actions: {
    initialize: (blogs) => set(() => ({ blogs })),

    add: (newBlog) => set((state) => ({ blogs: [...state.blogs, newBlog] })),

    like: async (id) => {
      const blog = get().blogs.find((b) => b.id === id)
      const updatedBlog = await blogService.update(id, {
        ...blog,
        likes: blog.likes + 1,
      })

      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === id ? updatedBlog : b)),
      }))
    },

    remove: async (id) => {
      await blogService.remove(id)

      set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }))
    },

    addComment: async (id, comment) => {
      const commentedBlog = await blogService.addComment(id, comment)

      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === id ? commentedBlog : b)),
      }))
    },
  },
}))

export const useBlogs = () => useBlogsStore((state) => state.blogs)
export const useBlogsActions = () => useBlogsStore((state) => state.actions)

const useUserStore = create((set) => ({
  user: null,
  users: [],
  actions: {
    setUser: (user) => set(() => ({ user })),
    initUsers: (users) => set(() => ({ users })),
  },
}))

export const useUserActions = () => useUserStore((state) => state.actions)
export const useUser = () => useUserStore((state) => state.user)
export const useUsers = () => useUserStore((state) => state.users)
