import { useEffect } from 'react'
import Head from 'next/head'
import { identify, reset } from '@tracelit/tracker'
import { useAuth } from '@/context/AuthContext'
import { AuthPage } from '@/components/AuthPage'
import { Dashboard } from '@/components/Dashboard'

export default function Home() {
  const { session, loading } = useAuth()

  useEffect(() => {
    if (session) {
      identify(session.userId, {
        email: session.email,
        name: session.name,
        plan: session.plan,
      })
    } else {
      reset()
    }
  }, [session])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>Tracelit Demo — Pages Router</title>
        <meta name="description" content="Next.js Pages Router CRUD demo with Tracelit tracking" />
      </Head>
      {session ? <Dashboard /> : <AuthPage />}
    </>
  )
}
