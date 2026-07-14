import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

import { Button } from '@/components/Button'
import { SimpleLayout } from '@/components/SimpleLayout'
import { createPost } from '@/api/postsApi'

export default function NewPost() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [errors, setErrors] = useState([])
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setErrors([])
    try {
      const post = await createPost({ title, body })
      router.push(`/posts/${post.slug}`)
    } catch (err) {
      const msgs = err.response?.data?.errors ?? ['Something went wrong.']
      setErrors(msgs)
      setSubmitting(false)
    }
  }

  return (
    <>
      <Head>
        <title>New Blog Post</title>
      </Head>
      <SimpleLayout title="New Post" intro="Write something worth reading.">
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
          <div className="space-y-1">
            <label
              htmlFor="title"
              className="block text-xl font-bold text-zinc-700"
            >
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500"
              placeholder="Enter the blog post title"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="body"
              className="block text-xl font-bold text-zinc-700"
            >
              Body
            </label>
            <textarea
              id="body"
              rows={12}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500"
              placeholder="Enter the blog post body"
            />
          </div>

          {errors.length > 0 && (
            <ul className="space-y-1 text-sm text-red-600">
              {errors.map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          )}

          <Button type="submit" disabled={submitting}>
            {submitting ? 'Publishing…' : 'Publish blog post'}
          </Button>
        </form>
      </SimpleLayout>
    </>
  )
}
