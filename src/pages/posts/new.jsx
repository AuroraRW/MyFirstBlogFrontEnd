import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { SimpleLayout } from '@/components/SimpleLayout'
import { createPost } from '@/api/postsApi'

export default function CreatePostPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors([])

    try {
      const result = await createPost({ title, description })
      router.push(`/posts/${result.post.slug}`)
    } catch (err) {
      console.error('Create post error:', err)
      if (err.response && err.response.data && err.response.data.errors) {
        setErrors(err.response.data.errors)
      } else {
        setErrors(['An unexpected error occurred'])
      }
    }
  }

  return (
    <>
      <Head>
        <title>Create New Post</title>
      </Head>
      <SimpleLayout title="Create New Post" intro="Write a new blog post.">
        <div className="md:border-l md:border-zinc-100 md:pl-6">
          <form onSubmit={handleSubmit} className="max-w-xl">
            {errors.length > 0 && (
              <div className="mb-4 rounded-md bg-red-50 p-4">
                <ul className="list-disc list-inside text-sm text-red-700">
                  {errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mb-4">
              <label htmlFor="title" className="block text-sm font-medium text-zinc-700 mb-1">
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block text-sm font-medium text-zinc-700 mb-1">
                Description
              </label>
              <input
                type="text"
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
              />
            </div>
            <button
              type="submit"
              className="rounded-md bg-zinc-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
            >
              Create Post
            </button>
          </form>
        </div>
      </SimpleLayout>
    </>
  )
}
