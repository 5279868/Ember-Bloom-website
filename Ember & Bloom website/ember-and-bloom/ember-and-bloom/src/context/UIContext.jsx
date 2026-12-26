import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const UIContext = createContext(null)

/** One overlay at a time: 'nav' | 'cart' | 'order' | 'menu' | 'shop' | 'roastery' | 'rewards' | 'contact' | 'gift' | 'info:<key>' */
export function UIProvider({ children }) {
  const [overlay, setOverlay] = useState(null)
  const [message, setMessage] = useState(null)
  const timer = useRef()

  const open = useCallback((name) => setOverlay(name), [])
  const close = useCallback(() => setOverlay(null), [])
  const toast = useCallback((text, action) => {
    clearTimeout(timer.current)
    setMessage({ text, action, key: Date.now() })
    timer.current = setTimeout(() => setMessage(null), 4500)
  }, [])
  const dismiss = useCallback(() => setMessage(null), [])

  const value = useMemo(() => ({ overlay, open, close, message, toast, dismiss }), [overlay, open, close, message, toast, dismiss])
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => useContext(UIContext)
