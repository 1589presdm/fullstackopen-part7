import { create } from 'zustand'

const useNotificationStore = create((set) => ({
  notification: null,
  type: null,

  actions: {
    setNotification: (message, type) =>
      set(() => ({ notification: message, type: type })),

    clear: () => set(() => ({ notification: null, type: null })),
  },
}))

export const useNotification = () =>
  useNotificationStore((state) => state.notification)

export const useNotificationAction = () =>
  useNotificationStore((state) => state.actions)

export const useNotificationType = () =>
  useNotificationStore((state) => state.type)
