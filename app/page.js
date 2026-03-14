import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export default function HomePage({ posts }: { posts: any[] }) {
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

      {/* Hero Section */}
      <section className="mb-12 text-center py-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          自动化技术教程
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          高质量编程教程，AI辅助生成，每日更新。免费学习，无广告干扰。
        </p>
      </section>

      {/* Featured Posts */}
      <section>
        <h2 className="text-3xl font-bold mb-6">最新文章</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="card p-6">
              <div className="mb-4">
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag: string) => (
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
                <h3 className="text-xl font-bold mb-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-gray-900 hover:text-blue-600"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  阅读更多 →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AdSense placeholder */}
      <section className="my-12 p-6 bg-gray-100 rounded-lg text-center">
        <p className="text-gray-500">广告位预留</p>
        <div className="h-24 flex items-center justify-center text-gray-400">
          Google AdSense 广告位
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 py-8 border-t text-center text-gray-600">
        <p>© 2024 AutoLearn. 自动生成的技术教程。</p>
      </footer>
    </div>
  )
}
