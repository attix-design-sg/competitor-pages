import { useEffect } from 'react'

const DEFAULT_TITLE = 'TradeAlgo — AI-Powered Financial Newsletter & Trading Intelligence'

function setMeta(property, content, attr = 'name') {
  let el = document.querySelector(`meta[${attr}="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
    setMeta('description', description)
    setMeta('og:title', title, 'property')
    setMeta('og:description', description, 'property')
    setMeta('twitter:title', title, 'property')
    setMeta('twitter:description', description, 'property')

    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [title, description])
}
