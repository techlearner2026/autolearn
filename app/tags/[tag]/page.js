import { notFound } from 'next/navigation'
import { getAllPosts } from '@/lib/posts'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = getAllPosts()
  const tags = new Set<string>()
  posts.forEach((post: any) => {
    if (post.frontmatter.tags) {
      post.frontmatter.tags.forEach((tag: string) => tags.add(tag))
    }
  })
  return Array.from(tags).map((tag) => ({ tag }))
}

export default function TagPage({ params }: { params: { tag: string } }) {
  const posts = getAllPosts().filter((post: any) =>
    post.frontmatter.tags?.includes(params.tag)
  )

  if (posts.length === 0) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="navbar mb-8 rounded-lg">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              AutoLearn
            </Link>
            <div className="space-x-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                首页
              </Link>
              <Link href="/tags" className="text-gray-600 hover:text-gray-900">
                标签
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900">
                关于
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/tags"
            className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
          >
            ← 返回标签云
          </Link>
          <h1 className="text-3xl font-bold">标签: {params.tag}</h1>
          <p className="text-gray-600 mt-2">共 {posts.length} 篇文章</p>
        </div>

        <div className="space-y-6">
          {posts.map((post: any) => (
            <article key={post.slug} className="card p-6">
              <h2 className="text-xl font-bold mb-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-gray-900 hover:text-blue-600"
                >
                  {post.frontmatter.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-2">
                {post.frontmatter.excerpt || post.frontmatter.description}
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <time dateTime={post.frontmatter.date}>
                  {formatDate(post.frontmatter.date)}
                </time>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-600 hover:text-blue-800"
                >
                  阅读 →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="mt-16 py-8 border-t text-center text-gray-600">
        <p>© 2024 AutoLearn. 自动生成的技术教程。</p>
      </footer>
    </div>
  )
}
