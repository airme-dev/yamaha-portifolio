import { useRef, useState } from 'react'
import './Portfoilo.css'

const videoShowcase = [
  {
    category: 'Yamaha Production',
    format: 'PROMOTIONAL VIDEO',
    label: 'YUMAHA PROMO · CUT 03.1',
    title: 'Yumaha Promotional Film',
    description:
      'A Yumaha multimedia promotion shaped around brand storytelling, with a polished visual presentation and cinematic pacing.',
    videoUrl:
      'https://res.cloudinary.com/ycggmdwo/video/upload/f_auto,q_auto/v1797124046/Yamaha_PROMO_3_1.mp4',
    posterUrl:
      'https://res.cloudinary.com/ycggmdwo/video/upload/f_auto,q_auto/v1797124046/Yamaha_PROMO_3_1.jpg',
  },
  {
    category: 'Yumaha Production',
    format: 'PROMOTIONAL VIDEO',
    label: 'YUMAHA PROMO · CUT 02.2',
    title: 'Yumaha Brand Showcase',
    description:
      'A second Yamaha promotional cut presenting the brand through focused visuals and a concise multimedia story.',
    videoUrl:
      'https://res.cloudinary.com/ycggmdwo/video/upload/f_auto,q_auto/v1797123425/Yamaha_promo_2_2.mp4',
    posterUrl:
      'https://res.cloudinary.com/ycggmdwo/video/upload/f_auto,q_auto/v1797123425/Yamaha_promo_2_2.jpg',
  },
  {
    category: 'Yamaha Production',
    format: 'PROMOTIONAL VIDEO',
    label: 'YUMAHA PROMO · CUT 01',
    title: 'Yumaha Promo Film',
    description:
      'A Yamaha promotional film that brings together visual storytelling and a refined production style to showcase the brand.',
    videoUrl:
      'https://res.cloudinary.com/ycggmdwo/video/upload/f_auto,q_auto/v1797121800/Yamaha_promo_1.mp4',
    posterUrl:
      'https://res.cloudinary.com/ycggmdwo/video/upload/f_auto,q_auto/v1797121800/Yamaha_promo_1.jpg',
  },
]

function Portfoilo() {
  const videoRefs = useRef([])
  const [playbackErrors, setPlaybackErrors] = useState({})

  const pauseOtherVideos = (activeVideo) => {
    videoRefs.current.forEach((video) => {
      if (video && video !== activeVideo && !video.paused) {
        video.pause()
      }
    })
  }

  const watchVideo = (index) => {
    const video = videoRefs.current[index]
    if (!video) return

    video.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'center',
    })

    video.play().catch(() => {
      setPlaybackErrors((errors) => ({
        ...errors,
        [index]: 'Playback could not start. Try using the player controls.',
      }))
    })
  }

  return (
    <section className="portfolio-section" id="portfolio" aria-labelledby="portfolio-title">
      <div className="portfolio-heading">
        <div>
          <p className="portfolio-eyebrow">SELECTED WORK</p>
          <h2 id="portfolio-title">
            Stories made
            <span>to be seen.</span>
          </h2>
        </div>
        <p className="portfolio-intro">
          A selection of films and moments brought to life through thoughtful
          storytelling and cinematic production.
        </p>
      </div>

      <div className="portfolio-grid">
        {videoShowcase.map((production, index) => (
          <article className="portfolio-card" key={production.title}>
            <div className="portfolio-preview">
              <video
                ref={(video) => {
                  videoRefs.current[index] = video
                }}
                className="portfolio-player"
                src={production.videoUrl}
                poster={production.posterUrl}
                aria-label={production.title}
                controls
                preload="metadata"
                playsInline
                onPlay={(event) => {
                  setPlaybackErrors((errors) => ({ ...errors, [index]: null }))
                  pauseOtherVideos(event.currentTarget)
                }}
                onError={() => {
                  setPlaybackErrors((errors) => ({
                    ...errors,
                    [index]: 'This video could not be loaded. Please try again later.',
                  }))
                }}
              >
                Your browser does not support HTML5 video.
              </video>
              <span className="portfolio-tag">{production.category}</span>
              <span className="portfolio-format">{production.format}</span>
            </div>
            {playbackErrors[index] && (
              <p className="portfolio-video-error" role="alert">
                {playbackErrors[index]}
              </p>
            )}

            <div className="portfolio-card-content">
              <p className="portfolio-card-label">
                {production.label}
              </p>
              <h3>{production.title}</h3>
              <p className="portfolio-card-description">{production.description}</p>
              <button
                className="portfolio-card-action"
                type="button"
                onClick={() => watchVideo(index)}
              >
                Watch Now
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Portfoilo