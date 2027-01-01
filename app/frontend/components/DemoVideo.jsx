import Section from './Section'

function Player({ video }) {
  const { media, title, poster } = video

  if (media.kind === 'file') {
    return (
      <video className="size-full" controls playsInline preload="metadata" poster={poster} title={title}>
        <source src={media.src} type="video/mp4" />
      </video>
    )
  }

  return (
    <iframe
      className="size-full"
      src={media.src}
      title={title}
      loading="lazy"
      allow="fullscreen; picture-in-picture"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}

// Nothing shows until a video is set in the content file.
export default function DemoVideo({ video }) {
  if (!video.media) return null

  return (
    <Section id="demo" heading={video.heading}>
      <div className="aspect-video w-full overflow-hidden rounded-3xl border border-line bg-surface">
        <Player video={video} />
      </div>
    </Section>
  )
}
