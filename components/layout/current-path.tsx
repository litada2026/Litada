'use client'

import { useEffect, useState } from 'react'

/**
 * The address the visitor opened, as shown in their browser bar. Read after hydration, because on the
 * server the path is the internal one (/vi/...) that proxy.ts rewrote to.
 */
export function CurrentPath({ label }: { label: string }) {
  const [path, setPath] = useState('')

  useEffect(() => {
    let current = window.location.pathname
    try {
      current = decodeURI(current)
    } catch {
      // Keep the encoded form if the address is not valid percent-encoding.
    }
    setPath(window.location.host + current)
  }, [])

  if (!path) return null

  return (
    <p className='mt-8 flex max-w-full flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-white/60'>
      <span>{label}</span>
      <span className='max-w-full truncate rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-white/90'>
        {path}
      </span>
    </p>
  )
}
