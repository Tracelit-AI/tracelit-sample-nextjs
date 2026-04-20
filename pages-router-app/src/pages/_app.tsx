import type { AppProps } from 'next/app'
import { useEffect } from 'react'
import { init } from '@tracelit/tracker'
import { AuthProvider } from '@/context/AuthContext'
import '@/styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    init({ token: process.env.NEXT_PUBLIC_TRACELIT_TOKEN! })
  }, [])

  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  )
}
