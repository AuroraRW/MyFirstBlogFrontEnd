import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useRouter } from 'next/router'
import NewPost from '@/pages/posts/new'
import { createPost } from '@/api/postsApi'

jest.mock('next/router', () => ({
  useRouter: jest.fn(),
}))

jest.mock('@/api/postsApi', () => ({
  createPost: jest.fn(),
}))

describe('NewPost page', () => {
  const push = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    useRouter.mockReturnValue({ push })
  })

  function fillAndSubmit({ title, description }) {
    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: title },
    })
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: description },
    })
    fireEvent.click(screen.getByRole('button', { name: /create post/i }))
  }

  it('renders a form with title and description inputs', () => {
    render(<NewPost />)

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /create post/i })
    ).toBeInTheDocument()
  })

  it('posts the form and redirects to the new post on success', async () => {
    createPost.mockResolvedValue({
      post: { title: 'some title', description: 'some content', slug: 'some-title' },
    })

    render(<NewPost />)

    fillAndSubmit({ title: 'some title', description: 'some content' })

    await waitFor(() => {
      expect(createPost).toHaveBeenCalledWith('some title', 'some content')
    })
    await waitFor(() => {
      expect(push).toHaveBeenCalledWith('/posts/some-title')
    })
  })

  it('displays errors on the form when the post is not successful', async () => {
    createPost.mockRejectedValue({
      response: { data: { errors: ['Title cannot be blank'] } },
    })

    render(<NewPost />)

    fillAndSubmit({ title: '', description: 'some content' })

    expect(await screen.findByText('Title cannot be blank')).toBeInTheDocument()
    expect(push).not.toHaveBeenCalled()
  })
})
