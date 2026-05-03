import { useCallback, useEffect, useRef } from 'react'
import type { TouchEvent } from 'react'
import type { Story } from '../types/story'
import { ProgressBar } from './ProgressBar'
import { StoryContent } from './StoryContent'

const LONG_PRESS_MS = 450
const SWIPE_MIN_PX = 48

type StoryViewerProps = {
  stories: Story[]
  currentIndex: number
  isOpen: boolean
  isPlaying: boolean
  imageReady: boolean
  progressAnimationKey: string | number
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
  onImageLoaded: () => void
  onPause: () => void
  onResume: () => void
}

export function StoryViewer({
  stories,
  currentIndex,
  isOpen,
  isPlaying,
  imageReady,
  progressAnimationKey,
  onClose,
  onPrevious,
  onNext,
  onImageLoaded,
  onPause,
  onResume,
}: StoryViewerProps) {
  const story = stories[currentIndex]
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const holdActiveRef = useRef(false)
  const suppressTapRef = useRef(false)
  const swipeHandledRef = useRef(false)

  const clearLongPress = useCallback(() => {
    if (longPressTimerRef.current !== null) {
      clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
  }, [])

  const handlePointerDown = useCallback(() => {
    clearLongPress()
    holdActiveRef.current = false
    longPressTimerRef.current = window.setTimeout(() => {
      holdActiveRef.current = true
      onPause()
    }, LONG_PRESS_MS)
  }, [clearLongPress, onPause])

  const handlePointerUp = useCallback(() => {
    clearLongPress()
    if (holdActiveRef.current) {
      holdActiveRef.current = false
      suppressTapRef.current = true
      onResume()
    }
  }, [clearLongPress, onResume])

  const handleTouchStart = useCallback((e: TouchEvent) => {
    const t = e.changedTouches[0]
    touchStartRef.current = { x: t.clientX, y: t.clientY }
  }, [])

  const handleTouchEnd = useCallback(
    (e: TouchEvent) => {
      const start = touchStartRef.current
      touchStartRef.current = null
      if (!start) return
      const t = e.changedTouches[0]
      const dx = t.clientX - start.x
      const dy = t.clientY - start.y
      if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy)) {
        swipeHandledRef.current = false
        return
      }
      swipeHandledRef.current = true
      if (dx < 0) onNext()
      else onPrevious()
    },
    [onNext, onPrevious],
  )

  useEffect(() => {
    if (!isOpen) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrevious()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose, onNext, onPrevious])

  const handleNavClick = useCallback(
    (direction: 'prev' | 'next') => {
      if (suppressTapRef.current) {
        suppressTapRef.current = false
        return
      }
      if (swipeHandledRef.current) {
        swipeHandledRef.current = false
        return
      }
      if (direction === 'prev') onPrevious()
      else onNext()
    },
    [onNext, onPrevious],
  )

  if (!isOpen || !story) return null

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black touch-none"
      role="dialog"
      aria-modal="true"
      aria-label="Story viewer"
    >
      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/70 to-transparent pb-10 pt-[env(safe-area-inset-top,0px)]">
        <ProgressBar
          stories={stories}
          currentIndex={currentIndex}
          animationKey={progressAnimationKey}
          isPlaying={isPlaying}
          imageReady={imageReady}
        />
        <div className="pointer-events-auto flex items-center justify-between px-3 pt-1">
          <p className="truncate text-sm font-semibold text-white drop-shadow">
            {story.username}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
          >
            Close
          </button>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col pt-14">
        <StoryContent
          story={story}
          storyKey={`${story.id}-${currentIndex}`}
          onLoaded={onImageLoaded}
        />

        <div
          className="absolute inset-0 flex touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            aria-label="Previous story"
            className="h-full w-1/2 cursor-e-resize bg-transparent"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onClick={() => handleNavClick('prev')}
          />
          <button
            type="button"
            aria-label="Next story"
            className="h-full w-1/2 cursor-w-resize bg-transparent"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onClick={() => handleNavClick('next')}
          />
        </div>
      </div>
    </div>
  )
}
