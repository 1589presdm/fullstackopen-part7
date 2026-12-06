const getUser = () => {
  const loggedUserJSON = window.localStorage.getItem('loggedUser')

  if (loggedUserJSON) {
    return JSON.parse(loggedUserJSON)
  }

  return null
}

const saveUser = (user) => {
  window.localStorage.setItem('loggedUser', JSON.stringify(user))
}

const removeUser = () => {
  window.localStorage.removeItem('loggedUser')
}

export { getUser, saveUser, removeUser }
