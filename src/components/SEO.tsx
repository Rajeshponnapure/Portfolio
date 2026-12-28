import { Helmet } from 'react-helmet-async';
import { PROFILE } from '../data/profile';

interface SEOProps {
  title: string;
  description: string;
  path: string;
}

const SITE_URL = 'https://rajeshponnapureddy.vercel.app';

export function SEO({ title, description, path }: SEOProps) {
  const fullUrl = `${SITE_URL}${path}`;
  const ogImage = `${SITE_URL}/og-image.png`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.fullName,
    url: SITE_URL,
    image: ogImage,
    email: PROFILE.email,
    jobTitle: PROFILE.title,
    sameAs: [PROFILE.links.github, PROFILE.links.linkedin],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressCountry: 'IN',
    },
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
