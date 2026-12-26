import { useState } from 'react'

/** Tracks a Swiper instance plus whether it is at an edge or has nothing to scroll. */
export function useCarousel() {
  const [swiper, setSwiper] = useState(null)
  const [state, setState] = useState({ start: true, end: false, locked: false })
  const sync = (s) => setState({ start: s.isBeginning, end: s.isEnd, locked: Boolean(s.isLocked) })
  const handlers = {
    onSwiper: (s) => { setSwiper(s); sync(s) },
    onSlideChange: sync, onReachEnd: sync, onFromEdge: sync, onResize: sync, onLock: sync, onUnlock: sync, onSnapGridLengthChange: sync,
  }
  return { swiper, state, handlers }
}
