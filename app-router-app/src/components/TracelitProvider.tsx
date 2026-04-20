'use client'

import { useEffect } from 'react'
import { init } from '@tracelit/tracker'

export function TracelitProvider() {
  useEffect(() => {
    init({ token: process.env.NEXT_PUBLIC_TRACELIT_TOKEN! })
  }, [])
  return null
}
