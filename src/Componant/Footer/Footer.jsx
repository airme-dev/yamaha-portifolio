import yuhamCover from '../../assets/Yuham Cover.png'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="footer-brand" href="#home" aria-label="Yuhama Multimedia Production home">
          <span className="footer-brand-mark">
            <img src={yuhamCover} alt="" />
          </span>
          <span className="footer-brand-copy">
            <span className="footer-brand-name">YUHAMA<span>.</span></span>
            <span className="footer-brand-tagline">MULTIMEDIA PRODUCTION</span>
          </span>
        </a>

        <div className="footer-socials" aria-label="Social media">
          <a
            href="https://www.tiktok.com/@yuhamamultimediaprodacti"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok (opens in a new tab)"
          >
            <svg
              className="footer-tiktok-logo"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.08 2.7 1.58 4.2 1.75v4.03c-1.4-.05-2.82-.34-4.02-.98-.52-.27-1-.6-1.45-.96-.01 3.05.01 6.1-.02 9.14-.08 1.45-.56 2.9-1.4 4.08-1.35 1.97-3.7 3.26-6.08 3.3-1.46.08-2.92-.32-4.16-1.08-2.05-1.21-3.49-3.42-3.71-5.8-.02-.5-.03-.99-.01-1.49.19-2.05 1.2-4.02 2.82-5.3 1.84-1.52 4.41-2.25 6.74-1.83.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.03.36-.64.42-1.12 1.08-1.37 1.8-.21.52-.15 1.1-.14 1.66.24 1.67 1.85 3.08 3.57 2.93 1.14-.01 2.23-.67 2.81-1.65.19-.33.4-.66.41-1.04.1-1.84.05-3.68.06-5.52.01-4.15-.01-8.3.03-12.45z" />
            </svg>
            TikTok
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} YUHAMA Multimedia Production. All Rights Reserved.</p>
        <p>Bethel Evana Mall, 5th Floor</p>
      </div>
    </footer>
  )
}

export default Footer