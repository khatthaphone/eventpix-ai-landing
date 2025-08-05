'use client'

import { useEffect, useState } from 'react'

interface ImageData {
  src: string
  alt: string
  attribution: string
}

const imageData: ImageData[] = [
  {
    src: '/images/asdrubal-luna-_i-nSeDMJYk-unsplash.jpg',
    alt: 'Event photography',
    attribution: 'Photo by <a href="https://unsplash.com/@infectedluna?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Asdrubal luna</a> on <a href="https://unsplash.com/photos/a-group-of-women-standing-next-to-each-other-on-a-beach-_i-nSeDMJYk?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/antenna-cw-cj_nFa14-unsplash.jpg',
    alt: 'Conference photography',
    attribution: 'Photo by <a href="https://unsplash.com/@antenna?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Antenna</a> on <a href="https://unsplash.com/photos/people-meeting-in-room-cw-cj_nFa14?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/antenna-ohNCIiKVT1g-unsplash.jpg',
    alt: 'Meeting photography',
    attribution: 'Photo by <a href="https://unsplash.com/@antenna?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Antenna</a> on <a href="https://unsplash.com/photos/people-sitting-on-chair-ohNCIiKVT1g?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/david-carballar-z36HhQCROvI-unsplash.jpg',
    alt: 'Party photography',
    attribution: 'Photo by <a href="https://unsplash.com/@david_carballar?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">david carballar</a> on <a href="https://unsplash.com/photos/women-wearing-prom-dresses-z36HhQCROvI?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/eduardo-barrios-Rsa3QNvb7cs-unsplash.jpg',
    alt: 'Group photography',
    attribution: 'Photo by <a href="https://unsplash.com/@koflights?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Eduardo Barrios</a> on <a href="https://unsplash.com/photos/a-group-of-women-posing-for-a-photo-Rsa3QNvb7cs?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/jonathan-borba-ICvEjZqw2ts-unsplash.jpg',
    alt: 'Social photography',
    attribution: 'Photo by <a href="https://unsplash.com/@jonathanborba?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Jonathan Borba</a> on <a href="https://unsplash.com/photos/a-group-of-women-sitting-on-top-of-a-bed-ICvEjZqw2ts?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/nguyen-quan-mebibzVfRC0-unsplash.jpg',
    alt: 'Event candids',
    attribution: 'Photo by <a href="https://unsplash.com/@quan12355?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">nguyen quan</a> on <a href="https://unsplash.com/photos/a-group-of-people-standing-next-to-each-other-mebibzVfRC0?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/nicholas-green-nPz8akkUmDI-unsplash.jpg',
    alt: 'Portrait photography',
    attribution: 'Photo by <a href="https://unsplash.com/@nickxshotz?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Nicholas Green</a> on <a href="https://unsplash.com/photos/shallow-focus-photography-of-man-in-white-shirt-nPz8akkUmDI?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  },
  {
    src: '/images/quino-al-l__g1muWh0U-unsplash.jpg',
    alt: 'Marathon photography',
    attribution: 'Photo by <a href="https://unsplash.com/@quinoal?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Quino Al</a> on <a href="https://unsplash.com/photos/man-running-with-no178-id-l__g1muWh0U?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>'
  }
]

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [email, setEmail] = useState('')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    const imageInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % imageData.length)
    }, 5000)

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearInterval(imageInterval)
    }
  }, [])

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thanks! We'll notify ${email} when we launch.`)
    setEmail('')
  }

  const currentImage = imageData[currentImageIndex]

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Event Pix AI",
    "applicationCategory": "Photography",
    "operatingSystem": "Web Browser",
    "description": "AI-powered photo hosting and discovery platform for event photographers. Host full-resolution images, enable face recognition search, OCR bib number detection, and monetize your photography.",
    "url": "https://eventpix.ai",
    "sameAs": [
      "https://twitter.com/eventpixai",
      "https://facebook.com/eventpixai",
      "https://instagram.com/eventpixai"
    ],
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/ComingSoon"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Event Pix AI",
      "url": "https://eventpix.ai"
    },
    "potentialAction": {
      "@type": "ViewAction",
      "name": "Get Notified",
      "target": "https://eventpix.ai"
    }
  };

  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      
      <div className="min-h-screen relative">
      {/* Full screen background images */}
      <div className="fullscreen-bg">
        {imageData.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-2000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover blur-sm"
              style={{ filter: 'blur(1px)' }}
            />
            <div className="bg-overlay" />
          </div>
        ))}
      </div>

      {/* Mouse follow gradient */}
      <div
        className="mouse-gradient"
        style={{
          '--x': `${mousePosition.x}%`,
          '--y': `${mousePosition.y}%`,
        } as React.CSSProperties}
      />

      {/* Image attribution */}
      <div className="fixed bottom-4 right-4 text-xs text-white bg-black bg-opacity-50 p-2 rounded z-20">
        <div dangerouslySetInnerHTML={{ __html: currentImage.attribution }} />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center p-6 flex-shrink-0">
          <div className="text-2xl md:text-3xl font-bold gradient-text">
            Event Pix AI
          </div>
          <div className="text-sm text-gray-300">
            Coming Soon
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex flex-col justify-center items-center px-6 py-4">
          <div className="max-w-6xl mx-auto text-center space-y-6 md:space-y-8">

            {/* Hero section */}
            <div className="space-y-4">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold gradient-text leading-tight">
                AI-Powered Event Photography Platform
              </h1>
              <p className="text-base md:text-lg text-white max-w-3xl mx-auto leading-relaxed">
                Host full-resolution images, enable face recognition search, and monetize your event photography like never before.
              </p>
              <div className="text-blue-400 text-sm md:text-base">
                Perfect for marathons, parties, conferences, and corporate events
              </div>
            </div>

            {/* Features grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 max-w-5xl mx-auto">
              <div className="feature-card glass p-3 md:p-4 rounded-xl">
                <div className="text-2xl md:text-3xl mb-2">📸</div>
                <h3 className="text-base md:text-lg font-semibold mb-1 text-white">Full Resolution Hosting</h3>
                <p className="text-xs md:text-sm text-gray-300">Professional-grade storage and delivery</p>
              </div>

              <div className="feature-card glass p-3 md:p-4 rounded-xl">
                <div className="text-2xl md:text-3xl mb-2">👥👦👧🧑‍🦱👩‍🦳</div>
                <h3 className="text-base md:text-lg font-semibold mb-1 text-white">AI Face Recognition</h3>
                <p className="text-xs md:text-sm text-gray-300">Find photos instantly with facial recognition</p>
              </div>

              <div className="feature-card glass p-3 md:p-4 rounded-xl">
                <div className="text-2xl md:text-3xl mb-2">🔢</div>
                <h3 className="text-base md:text-lg font-semibold mb-1 text-white">OCR Bib Numbers</h3>
                <p className="text-xs md:text-sm text-gray-300">Automatic bib detection for sports events</p>
              </div>

              <div className="feature-card glass p-3 md:p-4 rounded-xl">
                <div className="text-2xl md:text-3xl mb-2">💰</div>
                <h3 className="text-base md:text-lg font-semibold mb-1 text-white">Monetize Your Work</h3>
                <p className="text-xs md:text-sm text-gray-300">Earn from direct photo purchases</p>
              </div>

              <div className="feature-card glass p-3 md:p-4 rounded-xl">
                <div className="text-2xl md:text-3xl mb-2">🔒</div>
                <h3 className="text-base md:text-lg font-semibold mb-1 text-white">Password Protection</h3>
                <p className="text-xs md:text-sm text-gray-300">Control access with privacy settings</p>
              </div>

              <div className="feature-card glass p-3 md:p-4 rounded-xl">
                <div className="text-2xl md:text-3xl mb-2">⚡</div>
                <h3 className="text-base md:text-lg font-semibold mb-1 text-white">Lightning Fast</h3>
                <p className="text-xs md:text-sm text-gray-300">Advanced AI algorithms for instant search</p>
              </div>
            </div>

            {/* Email signup
            <div className="max-w-md mx-auto">
              <h2 className="text-xl md:text-2xl font-bold mb-4 gradient-text">
                Get Notified When We Launch
              </h2>
              <form onSubmit={handleEmailSubmit} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full p-3 rounded-lg bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <button
                  type="submit"
                  className="w-full p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  Notify Me at Launch
                </button>
              </form>
            </div> */}
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center p-4 text-gray-400 flex-shrink-0">
          <div className="text-xs md:text-sm">
            © 2025 eventpix.ai - All rights reserved
          </div>
        </footer>
      </div>
    </div>
    </>
  )
}
