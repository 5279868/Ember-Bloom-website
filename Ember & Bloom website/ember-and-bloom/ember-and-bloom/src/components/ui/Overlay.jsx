import { useEffect, useId, useRef } from 'react'
import { motion } from 'motion/react'
import { X } from 'lucide-react'

const FOCUSABLE = 'a[href],button:not(:disabled),input,select,textarea,[tabindex]:not([tabindex="-1"])'

/** Accessible dialog: traps focus, closes on Escape or backdrop, restores focus. side = 'right' | 'center' */
export default function Overlay({ title, subtitle, onClose, side = 'center', wide = false, footer, children }) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const before = document.activeElement
    const pad = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.overflow = 'hidden'
    document.body.style.paddingRight = `${pad}px`
    ref.current?.focus({ preventScroll: true })
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.paddingRight = ''
      before?.focus?.({ preventScroll: true })
    }
  }, [])

  // A view swap inside the dialog can remove the focused button, so pull focus back in.
  useEffect(() => {
    if (!ref.current?.contains(document.activeElement)) ref.current?.focus({ preventScroll: true })
  }, [title])

  useEffect(() => {
    const onEscape = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onEscape)
    return () => document.removeEventListener('keydown', onEscape)
  }, [onClose])

  const onKeyDown = (e) => {
    if (e.key !== 'Tab') return
    const nodes = [...ref.current.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null)
    if (!nodes.length) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const drawer = side === 'right'
  return (
    <div className={`fixed inset-0 z-50 flex ${drawer ? 'justify-end' : 'items-end justify-center sm:items-center sm:p-6'}`}>
      <motion.div className="absolute inset-0 bg-espresso/60" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={`relative flex w-full flex-col bg-white shadow-warm-lg outline-none ${
          drawer ? 'h-full max-w-[430px]' : `max-h-[92dvh] rounded-t-2xl sm:max-h-[86dvh] sm:rounded-2xl ${wide ? 'sm:max-w-[960px]' : 'sm:max-w-[520px]'}`
        }`}
        initial={drawer ? { x: '100%' } : { y: 40, opacity: 0 }}
        animate={drawer ? { x: 0 } : { y: 0, opacity: 1 }}
        exit={drawer ? { x: '100%' } : { y: 40, opacity: 0 }}
        transition={{ type: 'tween', duration: 0.28, ease: [0.22, 0.8, 0.3, 1] }}
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <h2 id={titleId} className="text-2xl leading-tight font-semibold">{title}</h2>
            {subtitle && <p className="mt-1 text-[0.95rem] text-bark">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-lg transition hover:bg-cream">
            <X className="size-5" />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">{children}</div>
        {footer && <footer className="border-t border-line px-5 py-4 sm:px-6">{footer}</footer>}
      </motion.div>
    </div>
  )
}
