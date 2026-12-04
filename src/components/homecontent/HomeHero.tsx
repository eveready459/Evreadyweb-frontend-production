'use client'

import React, { useRef, useEffect } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Image from 'next/image'

type content = {
  banner: any
}

export default function HomeHero({ banner }: content) {
  const sliderRef = useRef<any>(null)
  const sectionRef = useRef<HTMLElement | null>(null)

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    pauseOnHover: false,
    fade: true,
  }

  const goToNextSlide = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext()
    }
  }

  useEffect(() => {
    if (!sliderRef.current) return

    const sliderElement = sliderRef.current.innerSlider?.list
    if (!sliderElement) return

    const observer = new MutationObserver(() => {
      const currentSlide = sliderRef.current.innerSlider?.list.querySelector('.slick-active')
      if (currentSlide) {
        const videoEl = Array.from(
          currentSlide.querySelectorAll('video') as NodeListOf<HTMLVideoElement>
        ).find((v) => v.offsetParent !== null)

        if (videoEl) {
          if (sectionRef.current) {
            sectionRef.current
              .querySelectorAll<HTMLVideoElement>('video')
              .forEach((video) => {
                if (video !== videoEl) {
                  video.pause()
                  video.currentTime = 0
                }
              })
          }

          videoEl.onended = null
          videoEl.currentTime = 0
          videoEl.play().catch((err) => {
            console.warn('Autoplay failed:', err)
          })
          videoEl.onended = goToNextSlide
        } else {
          setTimeout(() => {
            goToNextSlide()
          }, 2000)
        }
      }
    })

    observer.observe(sliderElement, { attributes: true, subtree: true })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <section ref={sectionRef} className="w-full mx-auto bg-black home_banner">
      <Slider ref={sliderRef} {...settings}>
        {banner?.map((item: any, index: number) => (
          <div key={index}>
            {item?.desktop?.mediafile?.filename?.endsWith('.mp4') ? (
              <>
                {/* Desktop Video */}
                <video
                  className="w-full h-full object-cover hidden md:block"
                  muted
                  autoPlay
                  playsInline
                >
                  <source src={item?.desktop?.mediafile.url} type="video/mp4" />
                </video>

                {/* Mobile Video */}
                <video
                  className="w-full h-full object-cover block md:hidden"
                  muted
                  autoPlay
                  playsInline
                >
                  <source src={item?.mobile?.mediafile.url} type="video/mp4" />
                </video>
              </>
            ) : (
              <Image
                className="w-full h-full object-cover"
                src={item?.desktop?.mediafile.url}
                alt="banner"
                priority
                width={1640}
                height={600}
              />
            )}
          </div>
        ))}
      </Slider>
    </section>
  )
}
