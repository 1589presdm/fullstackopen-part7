import { useParams } from 'react-router-dom'
import { Paper, Typography, Button, Box, TextField } from '@mui/material'
import { useState } from 'react'

const Blog = ({ blogs, like, remove, userId, addComment }) => {
  const { id } = useParams()
  const blog = blogs.find((b) => b.id === id)
  const [newComment, setNewComment] = useState('')

  if (!blog) {
    return <div>Blog not found or loading...</div>
  }

  const handleAddComment = async (event) => {
    event.preventDefault()

    try {
      await addComment(blog.id, newComment)

      setNewComment('')
    } catch (error) {
      console.error('Failed to add comment', error)
    }
  }

  return (
    <Paper
      elevation={3}
      className="blog"
      sx={{ p: 3, mt: 3, maxWidth: 600, borderRadius: 2 }}
    >
      <Typography variant="h4" component="h2" gutterBottom>
        {blog.title}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        by {blog.author}
      </Typography>

      <Box sx={{ mt: 2 }}>
        <Typography
          component="a"
          href={blog.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {blog.url}
        </Typography>

        {/*<Typography>Added by {blog.user?.name || 'Unknown user'}</Typography>*/}
        <Typography>Added by {blog.user.name}</Typography>

        <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography>Likes: {blog.likes}</Typography>
          {userId && (
            <Button
              variant="contained"
              size="small"
              onClick={() => like(blog.id)}
            >
              like
            </Button>
          )}
        </Box>
        <Box
          component="form"
          onSubmit={handleAddComment}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: 150,
            mt: 3,
          }}
        >
          <Typography variant="h5" component="h3" gutterBottom>
            comments
          </Typography>

          <TextField
            label="add a comment"
            type="text"
            value={newComment}
            onChange={({ target }) => setNewComment(target.value)}
          />
          <Button type="submit" variant="contained">
            add comment
          </Button>

          <ul>
            {(blog.comments || []).map((comment, index) => (
              <li key={index}>{comment}</li>
            ))}
          </ul>
        </Box>

        {userId && blog.user?.id === userId && (
          <div>
            <Button
              variant="outlined"
              color="error"
              sx={{ mt: 3 }}
              onClick={() => remove(blog.id)}
            >
              remove
            </Button>
          </div>
        )}
      </Box>
    </Paper>
  )
}

export default Blog
