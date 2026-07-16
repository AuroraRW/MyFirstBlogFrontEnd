import { fireEvent, render, screen } from '@testing-library/react'
import NewPost from '../../pages/posts/new'

jest.mock('next/router', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

test('shows an error when the title is blank', async () => {
  render(<NewPost />)

  fireEvent.change(screen.getByLabelText('Description'), {
    target: { value: 'Some content' },
  })

  fireEvent.click(screen.getByRole('button', { name: 'Create Post' }))

  expect(
    await screen.findByText('Title cannot be blank')
  ).toBeInTheDocument()
})