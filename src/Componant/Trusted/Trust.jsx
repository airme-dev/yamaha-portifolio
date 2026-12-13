import './Trust.css'

const partners = [
  { category: 'አቢሲኒያ ባንክ', name: 'ስኬታማ ማስታወቂያዎች እና ዶክመንተሪ አቢሲኒያ ባንክ' },
  { category: 'አዋሽ ባንክ', name: 'ልዩ የማስታወቂያ ቀረጻ እና ቅንብር' },
  { category: 'ማለዳ ፎም', name: 'ማራኪ የንግድ ማስታወቂያዎች ' },
  { category: 'ቀስተደመና ስፖንጅ', name: 'የንግድ ማስታወቂያ ቀረጻ' },
  { category: 'አሚን አጠቃላይ ሆስፒታል', name: 'የህክምና አገልግሎት ማስታወቂያ' },
  { category: 'ኢትዮጠቢብ ሆስፒታል', name: 'ኮርፖሬት ቪዲዮ እና ማስታወቂያ' },
  { category: 'አረቢያን መጅሊስ', name: 'የዲጂታል ማስታወቂያ እና ፕሮሞሽን' },
  { category: 'ኢትዮ ሴራሚክስ', name: 'የኮርፖሬት ቪዲዮ እና ማስታወቂያ' },
  
]

function Trust() {
  return (
    <section className="trust-section" id="trusted" aria-labelledby="trust-title">
      <header className="trust-heading">
        <p className="trust-eyebrow">TRUSTED PARTNERS</p>
        <h2 id="trust-title">
          Brands &amp; Institutions <span>We Have</span>
          <br />
          <span>Our Proven Track Record</span>
        </h2>
        <p className="trust-intro">
         ዩሃማ መልቲሚዲያ እስካሁን በዘርፉ ካሉ ታላላቅ ተቋማት ጋር 
         በመሆን የንግድ ማስታወቂያዎችን እና የፕሮዳክሽን ስራዎችን አከናውኗል.

          ዩሀማ መልቲሚዲያ ፕሮዳክሽን በቲቪ ማስታወቂያ ብቻ ሳይሆን 
          ሀገራችን ላይ ለሚገኙ ከትላልቅ እስከ መካከለኛ የንግድ ተቋማት 
          ማለትም ሪልስቴት:ህክምና ዘርፍ : ፋሽን :ስነውበት ላይ ላሉ ቢዝነሶች 
          በትክክል ምን እንደፈለጉ እና ምን አይነት አላማ እንዳነገቡ ከስር 
          መሰረቱ በመረዳት እና ስትራቴጂ በማውጣት በተጠና መልኩ ሶሻል 
          ሚዲያቸውን ማኔጅ ያደርጋል።
        </p>
      </header>

      <div className="trust-grid">
        {partners.map((partner) => (
          <article className="trust-card" key={partner.name}>
            <p className="trust-card-category">{partner.category}</p>
            <h3>{partner.name}</h3>
            <span className="trust-card-mark" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}

export default Trust