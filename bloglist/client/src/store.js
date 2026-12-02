import { create } from 'zustand'

const useBlogsStore = create((set) => ({
  blogs: [],

  actions: {
    initialize: (blogs) => set(() => ({ blogs })),

    add: (newBlog) => set((state) => ({ blogs: [...state.blogs, newBlog] })),
  },
}))

export const useBlogs = () => useBlogsStore((state) => state.blogs)
export const useBlogsActions = () => useBlogsStore((state) => state.actions)
