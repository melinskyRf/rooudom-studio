import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: string
}

const SITE_NAME = 'rooudom'
const DEFAULT_URL = 'https://rooudomshop.com'
const DEFAULT_IMAGE = 'https://rooudomshop.com/og-image.png'

export function SEO({
  title,
  description,
  keywords,
  image = DEFAULT_IMAGE,
  url = DEFAULT_URL,
  type = 'website',
}: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Moda Personalizada Sob Encomenda`
  const fullUrl = url.startsWith('http') ? url : `${DEFAULT_URL}${url}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={type} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:url" content={fullUrl} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={image} />

      {/* Canonical */}
      <link rel="canonical" href={fullUrl} />
    </Helmet>
  )
}
