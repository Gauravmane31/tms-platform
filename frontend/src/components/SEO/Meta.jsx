import { Helmet } from 'react-helmet-async'

/**
 * Drop-in SEO meta tag component.
 * Usage: <Meta title="Our Mission" description="Open Bharat development..." />
 */
export default function Meta({
  title,
  description = 'TMS Foundation (BharatYuva) — Open Bharat development through youth-led collaboration.',
  image = 'https://tmsfoundation.in/og-image.png',
  url,
}) {
  const fullTitle = title ? `${title} | BharatYuva — TMS Foundation` : 'BharatYuva — TMS Foundation | Open Bharat Development'

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      <meta name="description"      content={description} />
      <meta name="robots"           content="index, follow" />
      <meta name="theme-color"      content="#1e3a8a" />

      {/* Open Graph */}
      <meta property="og:type"        content="website" />
      <meta property="og:title"       content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image"       content={image} />
      {url && <meta property="og:url" content={url} />}

      {/* Twitter Card */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image"       content={image} />
    </Helmet>
  )
}
