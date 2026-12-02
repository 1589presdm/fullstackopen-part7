import { Alert } from '@mui/material'
import { useNotification, useNotificationType } from '../useNotificationStore'

const Notification = () => {
  const notification = useNotification()
  const type = useNotificationType()

  if (!notification) {
    return null
  }

  return (
    <Alert severity={type} sx={{ mt: 2 }}>
      {notification}
    </Alert>
  )
}

export default Notification
