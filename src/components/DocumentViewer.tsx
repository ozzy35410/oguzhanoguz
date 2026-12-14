'use client'

import { useEffect, useRef, useState } from 'react'

export function DocumentViewer({ src, title }: { src: string; title: string }) {
  const [desktop, setDesktop] = useState(false)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [error, setError] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const update = () => setDesktop(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!desktop) return
    let cancelled = false
    let loadingTask: any
    let renderTask: any
    setError(false)
    async function render() {
      try {
        const moduleUrl = '/pdfjs/pdf.min.mjs'
        const pdfjs = await import(/* webpackIgnore: true */ moduleUrl)
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs'
        loadingTask = pdfjs.getDocument(src.split('#')[0])
        const document = await loadingTask.promise
        if (cancelled) return
        setTotal(document.numPages)
        const pdfPage = await document.getPage(page)
        if (cancelled || !canvasRef.current || !containerRef.current) return
        const natural = pdfPage.getViewport({ scale: 1 })
        const scale = Math.min(2, (containerRef.current.clientWidth - 32) / natural.width * window.devicePixelRatio)
        const viewport = pdfPage.getViewport({ scale })
        const canvas = canvasRef.current
        canvas.width = viewport.width
        canvas.height = viewport.height
        renderTask = pdfPage.render({ canvasContext: canvas.getContext('2d')!, viewport })
        await renderTask.promise
      } catch {
        if (!cancelled) setError(true)
      }
    }
    render()
    return () => { cancelled = true; renderTask?.cancel(); loadingTask?.destroy() }
  }, [desktop, page, src])

  if (!desktop) return <p className="text-sm text-zinc-600 dark:text-zinc-400">Document preview is available on larger screens. Use the links below to open or download the file.</p>

  return (
    <div ref={containerRef} className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex items-center justify-center gap-4 border-b border-zinc-200 p-3 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-200">
        <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className="disabled:opacity-40">Previous</button>
        <span aria-live="polite">Page {page} {total > 0 && `of ${total}`}</span>
        <button type="button" disabled={!total || page >= total} onClick={() => setPage(page + 1)} className="disabled:opacity-40">Next</button>
      </div>
      {error ? <p className="p-6 text-sm text-zinc-600 dark:text-zinc-400">Unable to display {title}. Please use the links below to open or download it.</p> : (
        <div className="max-h-[800px] overflow-auto p-4"><canvas ref={canvasRef} aria-label={`${title}, page ${page}`} className="mx-auto h-auto max-w-full bg-white shadow-sm" /></div>
      )}
    </div>
  )
}
