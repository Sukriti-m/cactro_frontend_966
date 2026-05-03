import type { Story } from '../types/story'
import { StoryThumbnail } from './StoryThumbnail'

type StoryListProps = {
  stories: Story[]
  onSelectStory: (index: number) => void
}

export function StoryList({ stories, onSelectStory }: StoryListProps) {
  return (
    <div className="border-b border-neutral-200/80 bg-white/90 px-2 py-3 backdrop-blur-sm">
      <div className="flex gap-3 overflow-x-auto overscroll-x-contain px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {stories.map((story, index) => (
          <StoryThumbnail
            key={story.id}
            story={story}
            onOpen={() => onSelectStory(index)}
          />
        ))}
      </div>
    </div>
  )
}
