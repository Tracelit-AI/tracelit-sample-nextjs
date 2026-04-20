'use client'

import { useAuth } from '@/context/AuthContext'
import { AuthPage } from '@/components/AuthPage'
import { Dashboard } from '@/components/Dashboard'
import { TracelitIdentity } from '@/components/TracelitIdentity'

export default function Home() {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <>
      <TracelitIdentity
        userId={session?.userId}
        traits={session ? { email: session.email, name: session.name, plan: session.plan } : undefined}
      />
      {session ? <Dashboard /> : <AuthPage />}
    </>
  )
}
