import { useEffect, useRef } from 'react'
import { asset } from '../utils/asset'

type Props = { src: string; poster: string }

// Silent looping background. It downloads and plays only while it is on screen;
// with reduced motion the poster picture stays and the video is never downloaded.
export default function BackgroundVideo({ src, poster }: Props) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    seen.observe(video)
    return () => seen.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={asset(src)}
      poster={asset(poster)}
      loop
      muted
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 w-full h-full object-cover"
    />
  )
}
