import React, { useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { SimpleLayout } from '@/components/SimpleLayout'
import { createPost } from '@/api/postsApi'

export default function NewPostPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors([])

    try {
      const data = await createPost({ title, description })
  
      if (data && data.post && data.post.slug) {
        router.push(`/posts/${data.post.slug}`)
      } else {
        setErrors(["Post created, but failed to parse the redirect slug."])
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.errors) {
        setErrors(err.response.data.errors)
      } else if (err.response && err.response.data && err.response.data.message) {
        setErrors([err.response.data.message])
      } else {
        setErrors(["An unexpected error occurred: " + (err.message || "Unknown Error")])
      }
    }
  }

  return (
    <>
      <Head>
        <title>Create Post - Spencer Sharp</title>
        <meta
          name="description"
          content="Share new insights, updates, and documentation on programming, product design, and engineering."
        />
      </Head>
      <SimpleLayout
        title="Publish a new piece of writing."
        intro="Fill out the fields below to create a new post. It will immediately map into your chronological list of articles."
      >
        <div className="md:border-l md:border-zinc-100 md:pl-6 max-w-xl">
          {errors.length > 0 && (
            <div className="mb-6 rounded-lg bg-red-50 p-4 border border-red-200">
              {errors.map((err, i) => (
                <p key={i} className="text-sm text-red-600 font-medium">
                  {err}
                </p>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-zinc-800">
                Title
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="title"
                  id="title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="block w-full rounded-md border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm ring-1 ring-zinc-900/10 focus:border-teal-500 focus:outline-none focus:ring-teal-500 sm:text-sm"
                  placeholder="Designing at scale..."
                />
              </div>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-zinc-800">
                Description / Body Content
              </label>
              <div className="mt-1">
                <textarea
                  name="description"
                  id="description"
                  rows={6}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="block w-full rounded-md border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm ring-1 ring-zinc-900/10 focus:border-teal-500 focus:outline-none focus:ring-teal-500 sm:text-sm"
                  placeholder="Write your long-form thoughts here..."
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex justify-center rounded-md bg-zinc-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600 transition"
              >
                Create Post
              </button>
            </div>
          </form>
        </div>
      </SimpleLayout>
    </>
  )
}
