import { getAllPosts } from '@/lib/posts'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export default function TagsPage() {
  const posts = getAllPosts()

  // 提取所有标签
  const tagCounts: Record<string, number> = {}
  posts.forEach((post: any) => {
    if (post.frontmatter.tags) {
      post.frontmatter.tags.forEach((tag: string) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1
      })
    }
  })

  const tags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])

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
        <h1 className="text-3xl font-bold mb-8">标签云</h1>
        <div className="flex flex-wrap gap-3">
          {tags.map(([tag, count]) => (
            <Link
              key={tag}
              href={`/tags/${tag}`}
              className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition"
            >
              {tag} ({count})
            </Link>
          ))}
        </div>

        {/* 如果没有标签 */}
        {tags.length === 0 && (
          <p className="text-gray-500 text-center py-12">
            暂无标签，请先添加一些文章。
          </p>
        )}
      </main>

      <footer className="mt-16 py-8 border-t text-center text-gray-600">
        <p>© 2024 AutoLearn. 自动生成的技术教程。</p>
      </footer>
    </div>
  )
}
