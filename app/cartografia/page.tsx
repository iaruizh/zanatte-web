'use client'
import { useEffect } from 'react'
import { CA_CSS, CA_BODY } from './carto-content'
import { iniciarMapa } from './mapa'

export default function CartografiaPage() {
  useEffect(() => iniciarMapa(), [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CA_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: CA_BODY }} />
    </>
  )
}
