"use client"

import { useState, useEffect } from 'react'
import { formatDistanceToNow } from 'date-fns'

interface FormattedRelativeTimeProps {
  timestamp: string;
}

export function FormattedRelativeTime({ timestamp }: FormattedRelativeTimeProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Render a placeholder on the server and initial client render
    return null
  }

  return (
    <>{formatDistanceToNow(new Date(timestamp), { addSuffix: true })}</>
  )
}
