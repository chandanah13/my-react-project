import { useEffect, useState } from 'react'
import type { PropertyImage } from '../../types'
import './ImageGallery.css'

interface ImageGalleryProps {
  images: PropertyImage[]
  title: string
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    setActiveIndex(0)
  }, [images])

  if (images.length === 0) {
    return null
  }

  const active = images[activeIndex]
  const step = (delta: number) =>
    setActiveIndex((index) => (index + delta + images.length) % images.length)

  return (
    <section className="gallery" aria-label={`Photos of ${title}`}>
      <div className="gallery__stage">
        <img className="gallery__image" src={active.url} alt={active.alt} />

        {images.length > 1 ? (
          <>
            <button
              className="gallery__nav gallery__nav--prev"
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              ‹
            </button>
            <button
              className="gallery__nav gallery__nav--next"
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              ›
            </button>
            <p className="gallery__counter">
              {activeIndex + 1} / {images.length}
            </p>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <ul className="gallery__thumbs">
          {images.map((image, index) => (
            <li key={image.url}>
              <button
                type="button"
                className={
                  index === activeIndex ? 'gallery__thumb gallery__thumb--active' : 'gallery__thumb'
                }
                aria-label={`Show photo ${index + 1}: ${image.alt}`}
                aria-current={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <img src={image.url} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
