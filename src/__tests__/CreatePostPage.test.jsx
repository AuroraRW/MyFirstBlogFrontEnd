import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import CreatePostPage from '@/pages/posts/new'
import { createPost } from '@/api/postsApi'
import { useRouter } from 'next/router'

jest.mock('@/api/postsApi')
jest.mock('next/router', () => ({
  useRouter: jest.fn(),
}))

describe('CreatePostPage', () => {
  const mockPush = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    useRouter.mockReturnValue({ push: mockPush })
  })

  it('renders the form with title and description inputs', () => {
    render(<CreatePostPage />)

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
  })

  it('renders a Create Post button', () => {
    render(<CreatePostPage />)

    expect(screen.getByRole('button', { name: /create post/i })).toBeInTheDocument()
  })

  it('submits the form and calls createPost API', async () => {
    createPost.mockResolvedValue({ post: { title: 'Test', description: 'Content', slug: 'test' } })

    render(<CreatePostPage />)

    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test Title' } })
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test Description' } })
    fireEvent.click(screen.getByRole('button', { name: /create post/i }))

    await waitFor(() => {
      expect(createPost).toHaveBeenCalledWith({ title: 'Test Title', description: 'Test Description' })
    })
  })

  it('redirects to the new post on successful creation', async () => {
    createPost.mockResolvedValue({ post: { title: 'Test', description: 'Content', slug: 'test-post' } })

    render(<CreatePostPage />)

    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test Title' } })
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test Description' } })
    fireEvent.click(screen.getByRole('button', { name: /create post/i }))

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/posts/test-post')
    })
  })

  it('displays errors when the API returns validation errors', async () => {
    createPost.mockRejectedValue({
      response: { data: { errors: ['Title cannot be blank'] } },
    })

    render(<CreatePostPage />)

    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: '' } })
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Test Description' } })
    fireEvent.click(screen.getByRole('button', { name: /create post/i }))

    await waitFor(() => {
      expect(screen.getByText('Title cannot be blank')).toBeInTheDocument()
    })
  })
})
