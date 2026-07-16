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
      await createPost({ title, description })
      router.push('/posts')
    } catch (error) {
      console.error('createPost failed:', error)
      const responseErrors = error.response?.data?.errors
      setErrors(responseErrors || ['Something went wrong. Please try again.'])
    }
  }

  return (
    <>
      <Head>
        <title>New Post - Spencer Sharp</title>
      </Head>
      <SimpleLayout
        title="Create a new post"
        intro="Add a title and description, then publish it to the blog."
      >
        <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
          {errors.length > 0 && (
            <ul className="rounded-md bg-red-50 p-4 text-sm text-red-700">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          )}

          <div>
            <label htmlFor="title" className="block text-sm font-medium text-zinc-800">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mt-2 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 focus:border-zinc-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-zinc-800">
              Description
            </label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="mt-2 block w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-800 focus:border-zinc-500 focus:outline-none"
            />
          </div>

          <Button type="submit">Create Post</Button>
        </form>
      </SimpleLayout>
    </>
  )
}