import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Decision Bias Checker',
  description: '在重要决定前，先慢下来想一想。一次性生成决策分析报告，帮助你识别可能的认知偏差、比较不同方案，并降低可避免的判断失误。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
