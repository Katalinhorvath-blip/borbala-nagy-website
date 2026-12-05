import Image from 'next/image'
import Header from '../components/Header'
import AboutText from '../components/content/AboutText'

export default function About() {
  return (
    <div className="page-container-scroll">
      <Header />
      <div className="main-content">
        <div className="content-wrapper-about">
          <div className="horizontal-layout">
            {/* Director Photo */}
            <div className="image-container">
              <Image
                src="/images/about/ABOUT IMAGE.jpg"
                alt="Borbála Nagy - Director"
                width={450}
                height={585.27}
                className="director-image"
                priority
              />
              <div className="image-credit">
                Photo: Sára Salamon
              </div>
            </div>
            
            {/* Biography Text */}
            <div className="text-container">
              <AboutText />
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright Footer */}
      <div className="copyright-footer">
        © 2026 Borbála Nagy. All rights reserved.
      </div>
    </div>
  )
}