import Link from 'next/link'

export default function AboutPage() {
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
        <div className="card p-8">
          <h1 className="text-3xl font-bold mb-6">关于 AutoLearn</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-600 mb-6">
              AutoLearn 是一个自动化技术教程平台，利用 AI 技术生成高质量的编程教程，帮助开发者快速学习新技术。
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">我们的使命</h2>
            <p>
              我们相信，优质的技术教育应该是免费的、易于获取的。通过自动化技术，我们可以持续生成高质量的教程内容，让每个人都能免费学习编程。
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">内容来源</h2>
            <p>
              本站内容由 AI 辅助生成，但经过人工编辑和质量审核。每篇文章都经过检查，确保：
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-6">
              <li>代码示例可运行</li>
              <li>步骤清晰易懂</li>
              <li>符合最佳实践</li>
              <li>无抄袭内容</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">隐私政策</h2>
            <p>
              我们尊重您的隐私。本站使用 Google Analytics 进行流量统计，使用 Google AdSense 显示广告。这些服务可能会收集匿名数据，以改善用户体验。
            </p>
            <p>
              我们不会主动收集或存储您的个人身份信息。如果您有任何隐私问题，请联系我们。
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">联系我们</h2>
            <p>
              如有问题或建议，请发送邮件至：<strong>380733676@qq.com</strong>
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-16 py-8 border-t text-center text-gray-600">
        <p>© 2024 AutoLearn. 自动生成的技术教程。</p>
      </footer>
    </div>
  )
}
