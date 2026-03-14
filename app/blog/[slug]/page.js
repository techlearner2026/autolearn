import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts } from '@/lib/posts'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post: any) => ({
    slug: post.slug,
  }))
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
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

      {/* Article */}
      <article className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            {post.frontmatter.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-600">
            <time dateTime={post.frontmatter.date}>
              {formatDate(post.frontmatter.date)}
            </time>
            {post.frontmatter.tags && (
              <div className="flex gap-2">
                {post.frontmatter.tags.map((tag: string) => (
                  <Link
                    key={tag}
                    href={`/tags/${tag}`}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* AdSense Top */}
        <div className="my-8 p-6 bg-gray-100 rounded-lg text-center">
          <p className="text-gray-500 text-sm">广告</p>
          <div className="h-24 flex items-center justify-center text-gray-400">
            Google AdSense 广告位（顶部）
          </div>
        </div>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* AdSense Middle */}
        <div className="my-8 p-6 bg-gray-100 rounded-lg text-center">
          <p className="text-gray-500 text-sm">广告</p>
          <div className="h-24 flex items-center justify-center text-gray-400">
            Google AdSense 广告位（中部）
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex justify-between mt-12 pt-8 border-t">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← 返回首页
          </Link>
          <Link
            href="/tags"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            查看所有标签 →
          </Link>
        </nav>
      </article>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t text-center text-gray-600">
        <p>© 2024 AutoLearn. 自动生成的技术教程。</p>
      </footer>
    </div>
  )
}
