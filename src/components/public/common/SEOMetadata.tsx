import React, { useEffect } from 'react';
import { useCMS } from '../../../context/CMSContext';

interface SEOMetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
}

export const SEOMetadata: React.FC<SEOMetadataProps> = ({
  title,
  description,
  keywords,
  ogImage,
}) => {
  const { settings } = useCMS();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${settings.churchName}`
      : settings.seoDefaults?.metaTitle || `${settings.churchName} | Apostle Walter Epie`;

    const metaDesc =
      description ||
      settings.seoDefaults?.metaDescription ||
      `Official website of ${settings.churchName} in Bamenda, Cameroon under Apostle Walter Epie. Theme: Jeremiah 29:11.`;

    document.title = fullTitle;

    // Update Meta Description
    let metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (!metaDescriptionTag) {
      metaDescriptionTag = document.createElement('meta');
      metaDescriptionTag.setAttribute('name', 'description');
      document.head.appendChild(metaDescriptionTag);
    }
    metaDescriptionTag.setAttribute('content', metaDesc);

    // Update OpenGraph Title
    let ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (!ogTitleTag) {
      ogTitleTag = document.createElement('meta');
      ogTitleTag.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitleTag);
    }
    ogTitleTag.setAttribute('content', fullTitle);

    // Update OpenGraph Description
    let ogDescTag = document.querySelector('meta[property="og:description"]');
    if (!ogDescTag) {
      ogDescTag = document.createElement('meta');
      ogDescTag.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescTag);
    }
    ogDescTag.setAttribute('content', metaDesc);

    // Update OpenGraph Image
    const imgUrl = ogImage || settings.seoDefaults?.ogImageUrl;
    if (imgUrl) {
      let ogImageTag = document.querySelector('meta[property="og:image"]');
      if (!ogImageTag) {
        ogImageTag = document.createElement('meta');
        ogImageTag.setAttribute('property', 'og:image');
        document.head.appendChild(ogImageTag);
      }
      ogImageTag.setAttribute('content', imgUrl);
    }

    // Inject Schema.org JSON-LD Structured Data for Church
    let jsonLdScript = document.getElementById('json-ld-church-schema');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'json-ld-church-schema';
      jsonLdScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(jsonLdScript);
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'Church',
      'name': settings.churchName || 'THE WEALTHY CHURCH INTERNATIONAL',
      'description': metaDesc,
      'url': window.location.origin,
      'telephone': settings.contactInfo?.phonePrimary || '+237600000000',
      'email': settings.contactInfo?.email || 'contact@thewealthychurch.org',
      'founder': {
        '@type': 'Person',
        'name': settings.seniorPastor || 'Apostle Walter Epie',
        'jobTitle': 'Lead Pastor / Founder',
      },
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': settings.contactInfo?.street || 'Bamenda City Centre',
        'addressLocality': settings.contactInfo?.city || 'Bamenda',
        'addressRegion': settings.contactInfo?.region || 'North West',
        'addressCountry': settings.contactInfo?.country || 'Cameroon',
      },
      'logo': settings.logoUrl || undefined,
      'sameAs': settings.socialMediaSection ? [] : undefined,
    };

    jsonLdScript.textContent = JSON.stringify(schemaData, null, 2);
  }, [title, description, keywords, ogImage, settings]);

  return null;
};

