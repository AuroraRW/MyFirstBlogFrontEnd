import { useState } from 'react'
import { useRouter } from 'next/router'

import { createPost } from '@/api/postsApi'

export default function NewPost() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])

  const router = useRouter()

  async function handleSubmit(event) {
    event.preventDefault()
    setErrors([])

    if (!title.trim()) {
      setErrors(['Title cannot be blank'])
      return
    }

    try {
      const data = await createPost({
        title,
        description,
      })

      router.push(`/posts/${data.post.slug}`)
    } catch (error) {
      const apiErrors =
        error.response?.data?.errors || ['Unable to create post']

      setErrors(apiErrors)
    }
  }

  return (
    <main>
      <h1>Create Post</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="description">Description</label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        {errors.map((error) => (
          <p key={error}>{error}</p>
        ))}

        <button type="submit">Create Post</button>
      </form>
    </main>
  )
}