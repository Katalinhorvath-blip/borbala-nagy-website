import Header from '../components/Header'
import PressContent from '../components/content/PressContent'

export default function Press() {
  return (
    <div className="page-container-scroll">
      <Header />
      <div className="main-content">
        <div className="content-wrapper-about">
          <PressContent />
        </div>
      </div>
      
      {/* Copyright Footer */}
      <div className="copyright-footer">
        © 2026 Borbála Nagy. All rights reserved.
      </div>
    </div>
  )
}
