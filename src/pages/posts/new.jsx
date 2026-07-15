import { useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'

import { Button } from '@/components/Button'
import { SimpleLayout } from '@/components/SimpleLayout'
import { createPost } from '@/api/postsApi'

export default function NewPost() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setErrors([])

    try {
      const { post } = await createPost({ title, description })
      router.push(`/posts/${post.slug}`)
    } catch (error) {
      setErrors(error?.response?.data?.errors ?? ['Something went wrong. Please try again.'])
      setSubmitting(false)
    }
  }

  return (
    <>
      <Head>
        <title>New Post - Spencer Sharp</title>
      </Head>
      <SimpleLayout
        title="Create a new post"
        intro="Share your long-form thoughts on programming, leadership, product design, and more."
      >
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
          {errors.length > 0 && (
            <ul className="rounded-md bg-red-50 p-4 text-sm text-red-700">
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
              className="mt-2 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-800 shadow-sm focus:border-zinc-500 focus:outline-none"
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
              className="mt-2 block w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-800 shadow-sm focus:border-zinc-500 focus:outline-none"
            />
          </div>

          <Button type="submit" disabled={submitting}>
            Create Post
          </Button>
        </form>
      </SimpleLayout>
    </>
  )
}
