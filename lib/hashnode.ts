const HASHNODE_GQL = 'https://gql.hashnode.com'
const HASHNODE_HOST = process.env.HASHNODE_HOST ?? ''

export type Post = {
  title: string
  brief: string
  slug: string
  publishedAt: string
  coverImage?: { url: string }
  tags: { name: string }[]
}

export type PostDetail = Post & {
  url: string
  content: { html: string }
  seo?: { title?: string; description?: string }
}

async function gql<T>(query: string, variables: Record<string, string>): Promise<T> {
  const res = await fetch(HASHNODE_GQL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`Hashnode API error: ${res.status}`)
  const json = await res.json()
  if (json.errors) throw new Error(json.errors[0].message)
  return json.data
}

export async function getPosts(): Promise<Post[]> {
  if (!HASHNODE_HOST) return []
  const data = await gql<{ publication: { posts: { edges: { node: Post }[] } } }>(
    `query GetPosts($host: String!) {
      publication(host: $host) {
        posts(first: 20) {
          edges {
            node {
              title brief slug publishedAt
              coverImage { url }
              tags { name }
            }
          }
        }
      }
    }`,
    { host: HASHNODE_HOST },
  )
  return data.publication?.posts?.edges?.map((e) => e.node) ?? []
}

export async function getPost(slug: string): Promise<PostDetail | null> {
  if (!HASHNODE_HOST) return null
  const data = await gql<{ publication: { post: PostDetail } }>(
    `query GetPost($host: String!, $slug: String!) {
      publication(host: $host) {
        post(slug: $slug) {
          title brief slug publishedAt url
          content { html }
          coverImage { url }
          tags { name }
          seo { title description }
        }
      }
    }`,
    { host: HASHNODE_HOST, slug },
  )
  return data.publication?.post ?? null
}

export async function getPostSlugs(): Promise<string[]> {
  const posts = await getPosts()
  return posts.map((p) => p.slug)
}
