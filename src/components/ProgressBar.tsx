import type { CSSProperties } from 'react'
import type { Story } from '../types/story'
import { STORY_DURATION_MS } from '../hooks/useStoryTimer'

type ProgressBarProps = {
  stories: Story[]
  currentIndex: number
  animationKey: string | number
  isPlaying: boolean
  imageReady: boolean
}

export function ProgressBar({
  stories,
  currentIndex,
  animationKey,
  isPlaying,
  imageReady,
}: ProgressBarProps) {
  const durationStyle = {
    ['--story-duration' as string]: `${STORY_DURATION_MS}ms`,
  } as CSSProperties

  return (
    <div
      className="flex gap-1 px-3 pt-3"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={stories.length}
      aria-valuenow={currentIndex + 1}
      aria-label="Story progress"
    >
      {stories.map((story, index) => {
        const isPast = index < currentIndex
        const isFuture = index > currentIndex
        const isCurrent = index === currentIndex

        return (
          <div
            key={story.id}
            className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30"
          >
            {isPast && <div className="h-full w-full bg-white" />}
            {isFuture && <div className="h-full w-0" />}
            {isCurrent && !imageReady && (
              <div className="h-full w-0 bg-white" aria-hidden />
            )}
            {isCurrent && imageReady && (
              <div
                key={animationKey}
                style={durationStyle}
                className={`h-full w-full origin-left bg-white animate-story-progress ${!isPlaying ? 'paused' : ''}`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
