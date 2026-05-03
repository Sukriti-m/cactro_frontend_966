import { useEffect, useState } from 'react'
import type { Story } from '../types/story'

type StoryContentProps = {
  story: Story
  storyKey: string | number
  onLoaded: () => void
}

export function StoryContent({ story, storyKey, onLoaded }: StoryContentProps) {
  const [showImage, setShowImage] = useState(false)

  useEffect(() => {
    setShowImage(false)
  }, [storyKey])

  return (
    <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black">
      {!showImage && (
        <div
          className="absolute inset-0 animate-pulse bg-neutral-900"
          aria-hidden
        />
      )}
      <img
        key={storyKey}
        src={story.image}
        alt={`Story by ${story.username}`}
        className={`max-h-full max-w-full object-contain transition-opacity duration-300 ease-out animate-story-fade ${showImage ? 'opacity-100' : 'opacity-0'}`}
        decoding="async"
        draggable={false}
        onLoad={() => {
          setShowImage(true)
          onLoaded()
        }}
      />
    </div>
  )
}
