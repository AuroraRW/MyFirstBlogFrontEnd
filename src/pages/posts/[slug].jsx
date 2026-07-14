import { ArticleLayout } from '@/components/ArticleLayout'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { getPost, getPosts } from '@/api/postsApi'
import { postParameters } from '@/lib/postUtilities'

export async function getStaticPaths() {
  const posts = await getPosts()

  const postParams = posts ? postParameters(posts) : []

  return {
    paths: postParams,
    fallback: 'blocking',
  }
}

export async function getStaticProps(context) {
  const currentPost = await getPost(context.params.slug)

  return {
    props: { post: currentPost || {} },
  }
}

export default function Post({ post }) {
  const meta = {
    author: 'Spencer Sharp',
    date: post.createdDate,
    title: post.title,
    description: post.body,
  }

  return (
    <>
      <Container className="mt-8">
        <div className="mx-auto max-w-2xl">
          <Button href="/posts">Back to Blog Posts</Button>
        </div>
      </Container>
      <ArticleLayout meta={meta}>{post.body}</ArticleLayout>
    </>
  )
}
