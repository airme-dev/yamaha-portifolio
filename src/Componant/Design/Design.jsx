import { useEffect, useRef, useState } from 'react'
import sewrTravelPoster from '../../assets/Sewr Travel Poster 1.jpg'
import mankiraBanner from '../../assets/Mankira Cafe Roll-Up Banner.png'
import bookLaunchPoster from '../../assets/Book Launch Poster 5.jpg'
import aljezeriPost13 from '../../assets/Aljezeri Social Media Posts 13.jpg'
import aljezeriPost11 from '../../assets/Aljezeri Social Media Posts 11.jpg'
import './Design.css'

const designs = [
  {
    title: 'Sewr Travel Poster',
    category: 'Travel & Tourism',
    image: sewrTravelPoster,
    imageAlt: 'Sewr tour and travel promotional poster',
  },
  {
    title: 'Mankira Cafe & Pizzeria',
    category: 'Food & Beverage',
    image: mankiraBanner,
    imageAlt: 'Mankira Cafe and Pizzeria roll-up banner',
  },
  {
    title: 'Book Launch Poster',
    category: 'Publishing',
    image: bookLaunchPoster,
    imageAlt: 'Book launch poster featuring a book cover and author',
  },
  {
    title: 'Aljezeri Social Post 13',
    category: 'Social Media',
    image: aljezeriPost13,
    imageAlt: 'Aljezeri Islamic Center social media campaign poster',
  },
  {
    title: 'Aljezeri Social Post 11',
    category: 'Social Media',
    image: aljezeriPost11,
    imageAlt: 'Aljezeri Islamic Center social media poster featuring a mosque',
  },
]

function Design() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % designs.length)
    }, 4500)

    return () => window.clearInterval(intervalId)
  }, [isPaused])

  const moveSlide = (direction) => {
    setActiveIndex((index) => (index + direction + designs.length) % designs.length)
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return

    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null

    if (Math.abs(distance) > 40) {
      moveSlide(distance < 0 ? 1 : -1)
    }
  }

  return (
    <section className="design-section" id="designs" aria-labelledby="design-title">
      <div className="design-heading">
        <div>
          <p className="design-eyebrow">DESIGN PORTFOLIO</p>
          <h2 id="design-title">
            Made to make
            <span>an impression.</span>
          </h2>
        </div>
        <p className="design-intro">
          Posters and brand designs created for stories, places, and people.
        </p>
      </div>

      <div
        className="design-carousel"
        role="region"
        aria-label="Featured designs"
        aria-roledescription="carousel"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX
        }}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="design-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {designs.map((design, index) => (
            <article
              className="design-slide"
              key={design.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${designs.length}: ${design.title}`}
              aria-hidden={index !== activeIndex}
            >
              <img
                src={design.image}
                alt={design.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </article>
          ))}
        </div>

        <button
          className="design-arrow design-arrow-previous"
          type="button"
          onClick={() => moveSlide(-1)}
          aria-label="Show previous design"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          className="design-arrow design-arrow-next"
          type="button"
          onClick={() => moveSlide(1)}
          aria-label="Show next design"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <div className="design-carousel-footer">
        <div className="design-caption">
          <span>{designs[activeIndex].category}</span>
          <h3>{designs[activeIndex].title}</h3>
        </div>
        <div className="design-controls">
          <div className="design-dots" role="group" aria-label="Choose a design">
            {designs.map((design, index) => (
              <button
                className={index === activeIndex ? 'is-active' : ''}
                key={design.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show design ${index + 1}: ${design.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            className="design-pause"
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
          >
            <span aria-hidden="true">{isPaused ? '▶' : 'Ⅱ'}</span>
            {isPaused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Design