import { AnimatePresence, motion } from 'motion/react'
import { useUI } from '../../context/UIContext.jsx'

export default function Toast() {
  const { message, dismiss } = useUI()
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex justify-center">
      <AnimatePresence mode="wait">
        {message && (
          <motion.div key={message.key} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} transition={{ duration: 0.2 }}
            className="pointer-events-auto flex min-h-12 max-w-full items-center gap-2 rounded-xl bg-espresso py-1 pr-2 pl-4 text-[0.95rem] text-cream shadow-warm-lg">
            <span className="py-1">{message.text}</span>
            {message.action && (
              <button type="button" onClick={() => { message.action.onClick(); dismiss() }} className="min-h-11 shrink-0 rounded-lg px-3 font-semibold text-amber-300 hover:text-amber-200">{message.action.label}</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
