import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NewPost from '@/pages/posts/new'
import { createPost } from '@/api/postsApi'

jest.mock('@/api/postsApi')

const pushMock = jest.fn()
jest.mock('next/router', () => ({
  useRouter: () => ({ push: pushMock }),
}))

beforeEach(() => {
  pushMock.mockClear()
  createPost.mockReset()
})

test('renders a title input, description input, and Create Post button', () => {
  render(<NewPost />)

  expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /create post/i })).toBeInTheDocument()
})

test('redirects to the new post when submission succeeds', async () => {
  const user = userEvent.setup()
  createPost.mockResolvedValue({
    post: { id: '1', title: 'some title', description: 'some content', slug: 'some-title' },
  })

  render(<NewPost />)

  await user.type(screen.getByLabelText(/title/i), 'some title')
  await user.type(screen.getByLabelText(/description/i), 'some content')
  await user.click(screen.getByRole('button', { name: /create post/i }))

  expect(createPost).toHaveBeenCalledWith({ title: 'some title', description: 'some content' })
  expect(pushMock).toHaveBeenCalledWith('/posts/some-title')
})

test('displays errors on the form when submission fails and does not redirect', async () => {
  const user = userEvent.setup()
  createPost.mockRejectedValue({
    response: { status: 400, data: { errors: ['Title cannot be blank'] } },
  })

  render(<NewPost />)

  await user.type(screen.getByLabelText(/description/i), 'some content')
  await user.click(screen.getByRole('button', { name: /create post/i }))

  expect(await screen.findByText('Title cannot be blank')).toBeInTheDocument()
  expect(pushMock).not.toHaveBeenCalled()
})
