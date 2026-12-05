// Keeps the music player playing across page changes.
// Internal link clicks fetch the next page and swap only the header and <main>,
// so the <music-player> (which lives outside both) is never torn down.
// Anything unusual falls back to a normal full page load.
(() => {
  const loadedScripts = () => new Set([...document.scripts].map((script) => script.src))

  let currentPath = location.pathname + location.search
  let navigationId = 0

  function shouldHandle(event, link) {
    if (event.defaultPrevented || event.button !== 0) return false
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
    if (!link || link.hasAttribute('download')) return false
    if (link.target && link.target !== '_self') return false

    const url = new URL(link.href, location.href)
    if (url.origin !== location.origin) return false
    // Files (pdf, mp3, images...) load normally; only pages are swapped
    if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith('.html')) return false
    // Same page, different #hash: let the browser jump
    if (url.pathname + url.search === currentPath && url.hash) return false

    return true
  }

  async function navigate(href, { push = true } = {}) {
    const id = ++navigationId
    const requested = new URL(href, location.href)

    let doc
    let finalUrl
    try {
      const response = await fetch(requested.href, { headers: { Accept: 'text/html' } })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      finalUrl = new URL(response.url || requested.href)
      finalUrl.hash = requested.hash
      doc = new DOMParser().parseFromString(await response.text(), 'text/html')
    } catch {
      location.href = requested.href
      return
    }

    // A newer click won the race
    if (id !== navigationId) return

    const newHeader = doc.querySelector('.site-header')
    const newMain = doc.querySelector('main')
    if (!newHeader || !newMain) {
      // e.g. redirect pages, which have no site layout
      location.href = requested.href
      return
    }

    // Load any page-specific component scripts this page needs that aren't loaded yet
    const scripts = loadedScripts()
    for (const script of doc.querySelectorAll('head script[type="module"][src]')) {
      const src = new URL(script.getAttribute('src'), finalUrl).href
      if (scripts.has(src)) continue
      const element = document.createElement('script')
      element.type = 'module'
      element.src = src
      document.head.append(element)
    }

    document.querySelector('.site-header').replaceWith(document.importNode(newHeader, true))
    document.querySelector('main').replaceWith(document.importNode(newMain, true))
    document.title = doc.title

    if (push) history.pushState({}, '', finalUrl.href)
    currentPath = location.pathname + location.search

    if (finalUrl.hash) {
      document.getElementById(decodeURIComponent(finalUrl.hash.slice(1)))?.scrollIntoView()
    } else if (push) {
      window.scrollTo(0, 0)
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', { page_location: location.href, page_title: document.title })
    }
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]')
    if (!shouldHandle(event, link)) return
    event.preventDefault()
    navigate(link.href)
  })

  window.addEventListener('popstate', () => {
    // Hash-only history steps don't need a new page
    if (location.pathname + location.search === currentPath) return
    navigate(location.href, { push: false })
  })
})()
