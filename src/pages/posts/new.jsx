import Head from 'next/head'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { SimpleLayout } from '@/components/SimpleLayout'
import { Button } from '@/components/Button'
import { createPost } from '@/api/postsApi'

export default function NewPost() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors([])

    const result = await createPost({ title, description })

    if (result.success) {
      router.push(`/posts/${result.data.post.slug}`)
    } else {
      setErrors(result.errors)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Head>
        <title>New Post - Spencer Sharp</title>
        <meta name="description" content="Create a new blog post." />
      </Head>
      <SimpleLayout
        title="Create a new post"
        intro="Share your thoughts with the world."
      >
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
          {errors.length > 0 && (
            <div className="rounded-md bg-red-50 p-4 border border-red-200">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    There were errors with your submission:
                  </h3>
                  <div className="mt-2 text-sm text-red-700">
                    <ul role="list" className="list-disc space-y-1 pl-5">
                      {errors.map((error, index) => (
                        <li key={index}>{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-zinc-700 mb-1"
            >
              Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="block w-full rounded-md border-zinc-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm bg-white px-3 py-2 text-zinc-900 ring-1 ring-zinc-900/10 placeholder:text-zinc-400 focus:ring-2"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-zinc-700 mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="block w-full rounded-md border-zinc-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm bg-white px-3 py-2 text-zinc-900 ring-1 ring-zinc-900/10 placeholder:text-zinc-400 focus:ring-2"
            />
          </div>

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Post'}
            </Button>
          </div>
        </form>
      </SimpleLayout>
    </>
  )
}
