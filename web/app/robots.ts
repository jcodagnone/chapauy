/**
 * Copyright 2025 The ChapaUY Authors
 * SPDX-License-Identifier: Apache-2.0
 */

import { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'meta-webindexer',
        disallow: '/',
      },
      {
        userAgent: 'meta-externalagent',
        disallow: '/',
      },
      {
        userAgent: 'facebookexternalhit',
        allow: '/',
        disallow: '/api/',
      },
      {
        userAgent: 'WhatsApp',
        allow: '/',
        disallow: '/api/',
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/documents', '/offenses?'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
