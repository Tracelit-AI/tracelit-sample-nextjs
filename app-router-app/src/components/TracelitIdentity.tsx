'use client'

import { useEffect } from 'react'
import { identify, reset } from '@tracelit/tracker'

interface Props {
  userId?: string
  traits?: Record<string, string>
}

export function TracelitIdentity({ userId, traits }: Props) {
  useEffect(() => {
    if (userId) {
      identify(userId, traits)
    } else {
      reset()
    }
  }, [userId, traits])
  return null
}
