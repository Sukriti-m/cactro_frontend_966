import { useEffect, useRef } from 'react'

export const STORY_DURATION_MS = 5000

export function useStoryTimer(
  enabled: boolean,
  onComplete: () => void,
  resetKey: string | number,
  durationMs: number = STORY_DURATION_MS,
): void {
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (!enabled) return

    const id = window.setTimeout(() => {
      onCompleteRef.current()
    }, durationMs)

    return () => window.clearTimeout(id)
  }, [enabled, resetKey, durationMs])
}
