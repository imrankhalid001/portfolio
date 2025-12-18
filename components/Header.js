import Head from 'next/head'

export const Header = ({ seo }) => {
  return (
    <Head>
      {/* Basic SEO */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content="Mobile App Developer, Android Developer, iOS Developer, Flutter, React Native, Cross-Platform Apps, Reactjs Developer, Software Engineer, Portfolio" />
      <meta name="author" content="Imran Khalid" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph / Social Media */}
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:type" content="website" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />

      {/* Structured Data for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Imran Khalid",
            "jobTitle": "Mobile & Cross-Platform App Developer",
            "url": "https://imrankhalid001.github.io/portfolio/",
            "sameAs": [
              "https://www.linkedin.com/in/imran-khalid-458a59161/",
              "https://github.com/imrankhalid001"
            ],
            "image": seo.image
          }),
        }}
      />
    </Head>
  )
}
