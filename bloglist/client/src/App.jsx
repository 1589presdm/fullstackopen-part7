import { useEffect } from 'react'
import { Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom'
import { AppBar, Toolbar, Button, Typography } from '@mui/material'
import Blog from './components/Blog'
import User from './components/User'
import blogService from './services/blogs'
import loginService from './services/login'
import usersService from './services/users'
import { setToken } from './utils/token'
import Notification from './components/Notification'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Bloglist from './components/BlogList'
import UserList from './components/UserList'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'
import { useNotificationAction } from './useNotificationStore'
import {
  useBlogs,
  useBlogsActions,
  useUser,
  useUserActions,
  useUsers,
} from './store'

const App = () => {
  const { initialize, add, like, remove, addComment } = useBlogsActions()
  const user = useUser()
  const { setUser } = useUserActions()
  const navigate = useNavigate()
  const blogs = useBlogs()
  const { initUsers } = useUserActions()
  const { setNotification, clear } = useNotificationAction()
  const users = useUsers()

  useEffect(() => {
    blogService.getAll().then((blogs) => initialize(blogs))
  }, [initialize])

  useEffect(() => {
    usersService.getAll().then((users) => initUsers(users))
  }, [initUsers])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      setToken(user.token)
    }
  }, [])

  const handleLogout = () => {
    window.localStorage.removeItem('loggedUser')
    setUser(null)
    navigate('/')
  }

  const login = async (loginObject) => {
    try {
      const user = await loginService.login(loginObject)
      window.localStorage.setItem('loggedUser', JSON.stringify(user))
      setToken(user.token)
      setUser(user)
      navigate('/')
    } catch {
      setNotification('wrong credentials', 'error')
      setTimeout(() => {
        clear()
      }, 5000)
    }
  }

  const likeHandler = async (id) => {
    await like(id)
  }

  const removeHandler = async (id) => {
    const blogToDelete = blogs.find((b) => b.id === id)

    if (
      window.confirm(
        `Do you want to delete ${blogToDelete.title} from bloglist?`,
      )
    ) {
      try {
        await remove(id)
        setNotification(
          `${blogToDelete.title} by ${blogToDelete.author} was deleted successfully`,
          'success',
        )
        setTimeout(() => {
          clear()
        }, 5000)
        navigate('/')
      } catch (error) {
        setNotification('you are not allowed to delete this blog', 'error')
        setTimeout(() => {
          clear()
        }, 5000)
      }
    }
  }

  const addBlog = async (blogObject) => {
    const returnedBlog = await blogService.create(blogObject)
    add(returnedBlog)
    setNotification(
      `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
      'success',
    )
    setTimeout(() => {
      clear()
    }, 5000)
    navigate('/')
  }

  const handleAddComment = async (id, comment) => {
    await addComment(id, comment)
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Blogs
          </Button>
          <Button color="inherit" component={Link} to="/users">
            Users
          </Button>
          {!user && (
            <Button color="inherit" component={Link} to="/login">
              LogIn
            </Button>
          )}
          {user && (
            <Button color="inherit" component={Link} to="/create">
              New blog
            </Button>
          )}
          {user && (
            <Button color="inherit" onClick={handleLogout}>
              LogOut
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <ErrorBoundary>
        <Routes>
          <Route path="/login" element={<LoginForm login={login} />} />
          <Route
            path="/create"
            element={
              user ? (
                <BlogForm createBlog={addBlog} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/blogs/:id"
            element={
              <Blog
                blogs={blogs}
                like={likeHandler}
                remove={removeHandler}
                userId={user?.id}
                addComment={handleAddComment}
              />
            }
          />
          <Route path="/" element={<Bloglist blogs={blogs} />} />
          <Route path="/users" element={<UserList users={users} />} />
          <Route path="/users/:id" element={<User users={users} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>

      <div>
        <Notification />
      </div>
    </>
  )
}

export default App
