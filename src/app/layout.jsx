import { AntdRegistry } from '@ant-design/nextjs-registry'
import '../styles/globals.css'

export const metadata = {
  title: 'Portfolio — Senior Frontend Developer',
  description: '8 years experience in React, Next.js, Vue.js & modern frontend development',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>{children}</AntdRegistry>
      </body>
    </html>
  )
}
