import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'
import { WEBSITE_URL } from '@/lib/constants'

function getCaseStudies() {
  const caseStudiesDir = path.join(process.cwd(), 'app/case-studies/p')
  const entries = fs.readdirSync(caseStudiesDir, { withFileTypes: true })
  
  return entries
    .filter(entry => entry.isDirectory())
    .map(entry => {
      const pagePath = path.join(caseStudiesDir, entry.name, 'page.mdx')

      return {
      url: `${WEBSITE_URL}/case-studies/p/${entry.name}`,
      lastModified: fs.statSync(pagePath).mtime,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      }
    })
}

function getMoreRoutes() {
  const moreDir = path.join(process.cwd(), 'app/more')
  const entries = fs.readdirSync(moreDir, { withFileTypes: true })
  
  return entries
    .filter(entry => entry.isDirectory())
    .map(entry => {
      const pagePath = path.join(moreDir, entry.name, 'page.tsx')

      return {
      url: `${WEBSITE_URL}/more/${entry.name}`,
      lastModified: fs.statSync(pagePath).mtime,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      }
    })
}

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = getCaseStudies()
  const moreRoutes = getMoreRoutes()
  const appDir = path.join(process.cwd(), 'app')
  
  const routes = [
    {
      url: WEBSITE_URL,
      lastModified: fs.statSync(path.join(appDir, 'page.tsx')).mtime,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${WEBSITE_URL}/thoughts`,
      lastModified: fs.statSync(path.join(appDir, 'thoughts', 'page.tsx')).mtime,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${WEBSITE_URL}/case-studies`,
      lastModified: fs.statSync(path.join(appDir, 'case-studies', 'page.tsx')).mtime,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...caseStudies,
    ...moreRoutes,
  ]

  return routes
} 
