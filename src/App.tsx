import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Story } from './types/story'
import { StoryList } from './components/StoryList'
import { StoryViewer } from './components/StoryViewer'
import { useStoryTimer } from './hooks/useStoryTimer'

export default function App() {
  const [stories, setStories] = useState<Story[]>([])
  const [loadError, setLoadError] = useState<string | null>(null)
  const [hasFetchedStories, setHasFetchedStories] = useState(false)
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [imageReady, setImageReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch('/stories.json')
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = (await res.json()) as Story[]
        if (!cancelled) {
          setStories(Array.isArray(data) ? data : [])
          setHasFetchedStories(true)
        }
      } catch {
        if (!cancelled) {
          setLoadError('Could not load stories.')
          setHasFetchedStories(true)
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const closeViewer = useCallback(() => {
    setIsViewerOpen(false)
    setIsPlaying(true)
    setImageReady(false)
  }, [])

  const openViewer = useCallback((index: number) => {
    setCurrentStoryIndex(index)
    setIsViewerOpen(true)
    setIsPlaying(true)
    setImageReady(false)
  }, [])

  const goPrevious = useCallback(() => {
    setCurrentStoryIndex((i) => {
      if (i <= 0) return i
      setImageReady(false)
      return i - 1
    })
  }, [])

  const goNext = useCallback(() => {
    setCurrentStoryIndex((i) => {
      if (i >= stories.length - 1) {
        queueMicrotask(closeViewer)
        return i
      }
      setImageReady(false)
      return i + 1
    })
  }, [closeViewer, stories.length])

  const timerEnabled =
    isViewerOpen &&
    isPlaying &&
    imageReady &&
    stories.length > 0 &&
    currentStoryIndex < stories.length

  const timerResetKey = `${currentStoryIndex}-${imageReady ? 'ready' : 'loading'}`

  useStoryTimer(timerEnabled, goNext, timerResetKey)

  useEffect(() => {
    if (!isViewerOpen || currentStoryIndex >= stories.length - 1) return
    const nextSrc = stories[currentStoryIndex + 1]?.image
    if (!nextSrc) return
    const img = new Image()
    img.decoding = 'async'
    img.src = nextSrc
  }, [isViewerOpen, currentStoryIndex, stories])

  const handleImageLoaded = useCallback(() => {
    setImageReady(true)
  }, [])

  const progressAnimationKey = useMemo(
    () => `${currentStoryIndex}-${imageReady ? 'r' : 'l'}`,
    [currentStoryIndex, imageReady],
  )

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col bg-neutral-100 shadow-xl ring-1 ring-black/5">
      <main className="flex min-h-screen flex-1 flex-col">
        <header className="border-b border-neutral-200 bg-white px-4 py-4">
          <h1 className="text-lg font-bold tracking-tight text-neutral-900">
            Stories
          </h1>
          <p className="text-xs text-neutral-500">Mobile preview</p>
        </header>

        {loadError && (
          <p className="px-4 py-3 text-sm text-red-600" role="alert">
            {loadError}
          </p>
        )}

        {!loadError && !hasFetchedStories && (
          <p className="px-4 py-6 text-sm text-neutral-500">Loading stories…</p>
        )}

        {!loadError && hasFetchedStories && stories.length === 0 && (
          <p className="px-4 py-6 text-sm text-neutral-500">No stories found.</p>
        )}

        {stories.length > 0 && (
          <StoryList stories={stories} onSelectStory={openViewer} />
        )}

        <section className="flex flex-1 flex-col items-center justify-center px-6 pb-12 text-center">
          <p className="text-sm text-neutral-500">
            Tap a profile ring to open the viewer. Inside: tap left or right, swipe, or
            use arrow keys. Hold to pause.
          </p>
        </section>
      </main>

      <StoryViewer
        stories={stories}
        currentIndex={currentStoryIndex}
        isOpen={isViewerOpen && stories.length > 0}
        isPlaying={isPlaying}
        imageReady={imageReady}
        progressAnimationKey={progressAnimationKey}
        onClose={closeViewer}
        onPrevious={goPrevious}
        onNext={goNext}
        onImageLoaded={handleImageLoaded}
        onPause={() => setIsPlaying(false)}
        onResume={() => setIsPlaying(true)}
      />
    </div>
  )
}
