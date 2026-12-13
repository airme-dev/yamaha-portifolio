import './Service.css'

const services = [
  {
    icon: 'film',
    category: 'BROADCAST & COMMERCIAL',
    title: 'የማስታወቂያ ቀረጻ እና ቅንብር',
    description:
      'ለቴሌቪዥን እና ለዲጂታል ሚዲያ የሚሆኑ የንግድ ማስታወቂያዎች ከስቶሪቦርድ ጀምሮ እስከ መጨረሻው የከለር ግሬዲንግ ስራ.',
  },
  {
    icon: 'share',
    category: 'DIGITAL GROWTH & STRATEGY',
    title: 'የሶሻል ሚዲያ ስልት እና ይዘት መፍጠር (',
    description:
      'ለቴሌቪዥን እና ለዲጂታል ሚዲያ የሚሆኑ የንግድ ማስታወቂያዎች ከስቶሪቦርድ ጀምሮ እስከ መጨረሻው የከለር ግሬዲንግ ስራ.',
  },
  {
    icon: 'clapper',
    category: 'STORYTELLING & INSTITUTIONAL',
    title: 'ዶክመንተሪ እና የኮርፖሬት ቪዲዮዎች',
    description:
      'ለ TikTok, Reels እና YouTube የሚሆኑ ማራኪ ይዘቶችን ማመንጨት፣ መቅረጽ እና የገጾቹን የዕለት ተዕለት እንቅስቃሴ በበላይነት መምራት.',
  },
  {
    icon: 'broadcast',
    category: 'LIVE & MULTI-CAM',
    title: 'የኤቨንት ዝግጅት እና ቀረጻ',
    description:
      'የቀጥታ ስርጭት (Live Coverage) እና የዝግጅት አስተዳደር.',
  },
]

function ServiceIcon({ name }) {
  if (name === 'film') {
    return (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 3v18M16 3v18M4 8h4m-4 5h4m8-5h4m-4 5h4" />
      </>
    )
  }

  if (name === 'share') {
    return (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.7 10.6 6.6-4.2m-6.6 7 6.6 4.2" />
      </>
    )
  }

  if (name === 'clapper') {
    return (
      <>
        <path d="M4 9h16v11H4zM4 9 2.8 4l16-3L20 6M4 9 2.8 4m7.1 3.8L8.7 3m7.1 3.8L14.4 2.1" />
      </>
    )
  }

  return (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M5.6 8a8 8 0 0 0 0 8m12.8-8a8 8 0 0 1 0 8M2.5 4.5a13 13 0 0 0 0 15m19-15a13 13 0 0 1 0 15" />
    </>
  )
}

function Service() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="services-intro">
        <p className="services-eyebrow">WHAT WE DO</p>
        <h2 id="services-title">
          <span>Full-Service Multimedia</span>
          <span>Production</span>
        </h2>
        <p className="services-description">
          ከሀሳብ አፈጣጠርና እቅድ ዝግጅት ጀምሮ እስከ ዘመናዊ የቪዲዮ ቀረጻ፣ ኤዲቲንግ እና የዲጂታል ሚዲያ አስተዳደር ድረስ የተሟላ አገልግሎት እንሰጣለን።
          ለተለያዩ ድርጅቶችና ብራንዶች የንግድ ማስታወቂያዎችን፣ ዶክመንተሪዎችን፣ የኮርፖሬት ቪዲዮዎችን፣ የሶሻል ሚዲያ ይዘቶችን እና የዝግጅት ቀረጻዎችን በጥራትና በሙያዊ ብቃት እናቀርባለን።
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <ServiceIcon name={service.icon} />
              </svg>
            </div>
            <p className="service-category">{service.category}</p>
            <h3>{service.title}</h3>
            <p className="service-card-description">{service.description}</p>
            <div className="service-card-rule" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}

export default Service