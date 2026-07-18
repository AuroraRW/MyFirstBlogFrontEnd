import { useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { Container } from '@/components/Container'
import { Button } from '@/components/Button'

const BACKEND_URL = process.env.NEXT_PUBLIC_DOTNET_SERVER_URL || 'http://localhost:5000'

export default function NewPost() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])

  async function handleSubmit(e) {
    e.preventDefault()
    setErrors([])

    try {
      const res = await fetch(`${BACKEND_URL}/posts/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      })

      const data = await res.json()

      if (res.ok) {
        router.push(`/posts/${data.post.slug}`)
      } else {
        setErrors(data.errors || ['Something went wrong. Please try again.'])
      }
    } catch (err) {
      setErrors(['Something went wrong. Please try again.'])
    }
  }

  return (
    <>
      <Head>
        <title>New Post</title>
      </Head>
      <Container className="mt-16 sm:mt-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl">
            Create New Post
          </h1>

          {errors.length > 0 && (
            <div className="mt-6 rounded-md bg-red-50 border border-red-200 p-4">
              <ul className="list-disc list-inside text-sm text-red-600">
                {errors.map((error, i) => (
                  <li key={i}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-2 shadow-sm placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10 sm:text-sm"
                placeholder="Post title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-2 shadow-sm placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10 sm:text-sm"
                placeholder="Post description"
              />
            </div>

            <div>
              <Button type="submit">
                Create Post
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </>
  )
}
