import Header from '../components/Header'
import ContactContent from '../components/content/ContactContent'

export default function Contact() {
  return (
    <div className="page-container-scroll">
      <Header />
      <div className="main-content">
        <div className="content-wrapper-about">
          <ContactContent />
        </div>
      </div>
      
      {/* Copyright Footer */}
      <div className="copyright-footer">
        © 2026 Borbála Nagy. All rights reserved.
      </div>
    </div>
  )
}