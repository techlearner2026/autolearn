import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AutoLearn - 自动化技术教程',
  description: '自动生成的高质量技术教程，帮助开发者快速学习',
  keywords: '技术教程,编程,AI,自动化,开发工具',
  openGraph: {
    title: 'AutoLearn - 你的技术学习助手',
    description: '自动生成的高质量技术教程',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
