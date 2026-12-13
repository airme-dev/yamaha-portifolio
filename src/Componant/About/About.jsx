import { useEffect, useRef, useState } from 'react'
import yuhamaSocialPoster from '../../assets/Yuhama Social Media Post 1.png'
import './About.css'

function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true

    return (
      !('IntersectionObserver' in window) ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    )
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section || isVisible) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.01 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      className={`about-section${isVisible ? ' is-visible' : ''}`}
      id="about"
      aria-labelledby="about-title"
      ref={sectionRef}
    >
      <figure className="about-image">
        <img
          src={yuhamaSocialPoster}
          alt="Yuhama Multimedia Production social media poster"
          loading="lazy"
        />
      </figure>

      <div className="about-copy">
        <p className="about-eyebrow">ABOUT YUHAMA</p>
        <h2 id="about-title">
          የፈጠራ ራዕይ ከሙያዊ የፕሮዳክሽን
          <br />
          ብቃት ጋር <span> የሚገናኝበት ስፍራ።</span>
          <br />
          <span></span>
        </h2>
        <p className="about-description">
          <strong>ዩሃማ መልቲሚዲያ ፕሮዳክሽን</strong> በአሁኑ የፈጣን የዲጂታል ለውጥ ወቅት፣ አንድ ድርጅት በገበያው 
             ውስጥ ጎልቶ ለመታየት ያለው ብቸኛው አማራጭ ጥራት ያለውና 
            ተጽዕኖ ፈጣሪ የሆነ የእይታ (Visual) መረጃ ማቅረብ ነው ። ዩሃማ 
            መልቲሚዲያ ፕሮዳክሽን እጅግ ዘመናዊ ቴክኖሎጂን ከፈጠራ 
           ጥበብ ጋር በማቀናጀት፣ ድርጅትዎ የሚፈልገውን ግብ እንዲመታ 
            በቁርጠኝነት ይሰራል ። የእኛ መለያ "ጥራት፣ ቅልጥፍና እና ያለ 
           እንከን ስራን በወቅቱ ማድረስ" ነው ።
        </p>
        <p className="about-description about-description-secondary">
            ዩሃማ መልቲሚዲያ ፕሮዳክሽን ዘመናዊ የቪዲዮ ቀረጻ ቴክኖሎጂን ከፈጠራ ጥበብ ጋር በማቀናጀት፣ ማራኪና ተጽዕኖ ፈጣሪ የሆኑ የምስል እና የድምፅ ስራዎችን የሚያቀርብ ድርጅት ነው።

          በልምድ ባካበቱ ዳይሬክተሮች፣ የካሜራ ባለሙያዎች፣ ኤዲተሮች፣ የድምፅ ባለሙያዎች እና የግራፊክስ ባለሙያዎች በመታገዝ፣ እያንዳንዱን ስራ በጥራት፣ በፈጠራ እና በሙያዊ ብቃት እናከናውናለን::

          የእኛ መለያ፦ ጥራት፣ ቅልጥፍና እና ያለ እንከን ስራን በወቅቱ ማድረስ
        </p>
         
      </div>
    </section>
  )
}

export default About