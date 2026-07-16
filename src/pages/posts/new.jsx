import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

import { SimpleLayout } from '@/components/SimpleLayout'
import { Button } from '@/components/Button'
import { createPost } from '@/api/postsApi'

export default function NewPost() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])

  async function handleSubmit(event) {
    event.preventDefault()
    setErrors([])

    try {
      const { post } = await createPost(title, description)
      router.push(`/posts/${post.slug}`)
    } catch (error) {
      setErrors(
        error?.response?.data?.errors ?? ['Something went wrong. Please try again.']
      )
    }
  }

  return (
    <>
      <Head>
        <title>New Post - Spencer Sharp</title>
      </Head>
      <SimpleLayout
        title="Create a new post"
        intro="Share your thoughts with the world."
      >
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
          {errors.length > 0 && (
            <ul className="space-y-1 text-sm text-red-600">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          )}

          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-zinc-800"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-2 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-zinc-800"
            >
              Description
            </label>
            <input
              id="description"
              name="description"
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="mt-2 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>

          <Button type="submit">Create Post</Button>
        </form>
      </SimpleLayout>
    </>
  )
}
