'use client'
import { ConfigProvider } from 'antd'

export default function ThemeProvider({ children }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#10b981',
          colorBgContainer: '#ffffff',
          colorBorder: '#e5e7eb',
          colorText: '#111827',
          colorTextSecondary: '#6b7280',
          borderRadius: 0,
          fontFamily: "'Roboto Mono', monospace",
        },
        components: {
          Progress: { remainingColor: '#e5e7eb' },
          Timeline: { tailColor: '#e5e7eb', dotBorderColor: '#e5e7eb' },
          Tag: { defaultBg: 'transparent', defaultColor: '#6b7280' },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
