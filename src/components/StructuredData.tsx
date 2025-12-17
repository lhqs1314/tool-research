import React from 'react';
import Head from '@docusaurus/Head';

interface StructuredDataProps {
  type?: 'website' | 'article' | 'breadcrumb';
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}

export default function StructuredData({
  type = 'website',
  title = '工具调研知识库',
  description = '精选开发者工具生态全景图，涵盖AI工具、开发效能、代码质量、数据库管理等多个领域，帮助开发者提升工作效率',
  url = 'https://docs.tools.ninthfeast.com',
  image = 'https://docs.tools.ninthfeast.com/img/og-image.png',
  datePublished,
  dateModified,
}: StructuredDataProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': type === 'article' ? 'Article' : 'WebSite',
    name: title,
    description: description,
    url: url,
    image: image,
    author: {
      '@type': 'Person',
      name: 'lhqs',
      email: 'lhqs1314@gmail.com',
      url: 'https://github.com/lhqs',
    },
    publisher: {
      '@type': 'Organization',
      name: '工具调研知识库',
      logo: {
        '@type': 'ImageObject',
        url: 'https://docs.tools.ninthfeast.com/img/logo.svg',
      },
    },
    inLanguage: 'zh-CN',
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
  };

  // Additional structured data for website
  const websiteStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '工具调研知识库',
    alternateName: 'Tool Research Knowledge Base',
    url: 'https://docs.tools.ninthfeast.com',
    description: '精选开发者工具生态全景图',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://docs.tools.ninthfeast.com/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  // Organization structured data
  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '工具调研知识库',
    url: 'https://docs.tools.ninthfeast.com',
    logo: 'https://docs.tools.ninthfeast.com/img/logo.svg',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'lhqs1314@gmail.com',
      contactType: 'Customer Service',
    },
    sameAs: [
      'https://github.com/lhqs',
    ],
  };

  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      {type === 'website' && (
        <>
          <script type="application/ld+json">
            {JSON.stringify(websiteStructuredData)}
          </script>
          <script type="application/ld+json">
            {JSON.stringify(organizationData)}
          </script>
        </>
      )}
    </Head>
  );
}
