import type { Story } from '../types/story'

type StoryThumbnailProps = {
  story: Story
  onOpen: () => void
}

export function StoryThumbnail({ story, onOpen }: StoryThumbnailProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex shrink-0 flex-col items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
      aria-label={`Open story from ${story.username}`}
    >
      <span className="rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 p-0.5">
        <span className="block size-[68px] overflow-hidden rounded-full bg-white p-0.5">
          <img
            src={story.image}
            alt=""
            className="size-full rounded-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </span>
      </span>
      <span className="max-w-[72px] truncate text-[11px] font-medium text-neutral-700">
        {story.username}
      </span>
    </button>
  )
}
