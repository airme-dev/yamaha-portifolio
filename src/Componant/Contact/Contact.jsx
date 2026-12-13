import './Contact.css'

const services = [
  'TVC & Digital Ads',
  'Social Media Content Creation & Management',
  'Documentary & Corporate Videos',
  'Event Production & Live Coverage',
]

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Production brief from ${formData.get('name')}`)
    const body = encodeURIComponent(
      [...formData.entries()]
        .map(([label, value]) => `${label}: ${value}`)
        .join('\n'),
    )

    window.location.href = `mailto:hello@yuhama.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-layout">
        <div className="contact-information">
          <p className="contact-eyebrow">GET IN TOUCH</p>
          <h2 id="contact-title">
            Ready to Bring Your
            <br className="contact-heading-break" />
            <span>Vision</span> to Screen?
          </h2>
          <p className="contact-description">
            Reach out to our production team to discuss your upcoming commercial,
            corporate documentary, live event coverage, or social media campaign.
          </p>

          <div className="contact-details">
            <article className="contact-detail-card">
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7.2 3.5h2.6l1.3 4.1-1.8 1.8a15 15 0 0 0 5.3 5.3l1.8-1.8 4.1 1.3v2.6a2 2 0 0 1-2.2 2A16.3 16.3 0 0 1 4.9 5.7a2 2 0 0 1 2.3-2.2Z" />
                </svg>
              </span>
              <div>
                <h3>PHONE NUMBERS</h3>
                <a href="tel:+251922092225">+251 922 092 225</a>
                <a href="tel:+251969308319">+251 969 308 319</a>
              </div>
            </article>

            <article className="contact-detail-card">
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" />
                  <circle cx="12" cy="10" r="2.4" />
                </svg>
              </span>
              <div>
                <h3>STUDIO &amp; OFFICE ADDRESS</h3>
                <p>Bethel Evana Mall, 5th Floor</p>
              </div>
            </article>
          </div>
        </div>

        <div className="contact-form-panel">
          <h3 className="contact-form-title">Send Us a Production Brief</h3>
          <p className="contact-form-intro">
            Complete the form below and a YUHAMA producer will respond promptly.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-field">
              <label htmlFor="contact-name">FULL NAME / COMPANY *</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name or organization"
                required
              />
            </div>

            <div className="contact-form-field">
              <label htmlFor="contact-phone">PHONE NUMBER *</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+251 9XX XXX XXX"
                required
              />
            </div>

            <div className="contact-form-field">
              <label htmlFor="contact-email">EMAIL ADDRESS</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
              />
            </div>

            <div className="contact-form-field">
              <label htmlFor="contact-service">SERVICE NEEDED</label>
              <select id="contact-service" name="service" defaultValue={services[0]}>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form-field contact-form-field-full">
              <label htmlFor="contact-project">PROJECT DETAILS *</label>
              <textarea
                id="contact-project"
                name="project details"
                placeholder="Tell us about your project goals, timeline, and any details that will help us get started."
                rows="5"
                required
              />
            </div>

            <button className="contact-submit" type="submit">
              Send Message
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-7 7 7-7 7" />
              </svg>
            </button>
            <p className="contact-form-note">
              Submitting opens your email app with your brief ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
