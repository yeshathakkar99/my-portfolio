import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'
import type { Image } from 'sanity'
import type { Project } from '@/types/Project'
import clientConfig from './config/client-config'
import type { Page } from '@/types/Page'

// Create Sanity client
export const sanityClient = createClient(clientConfig)

// Image URL builder for handling Sanity images
export const imageBuilder = imageUrlBuilder(sanityClient)

// Helper function to build image URLs
export function urlFor(source: Image) {
  return imageBuilder?.image(source)
}

// GROQ query to fetch all projects with full projection
export const getAllProjectsQuery = `
  *[_type == "project"] {
    _id,
    _type,
    name,
    "slug": slug.current,
    image,
    url,
    content
  }
`

export const getProjectQuery = `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    _type,
    name,
    "slug": slug.current,
    image,
    url,
    content
  }
`

export const getAllPagesQuery = `
  *[_type == "page"] {
    _id,
    _createdAt,
    _type,
    title,
    "slug": slug.current,
    content
  }
`

export const getPageQuery = `
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    _createdAt,
    _type,
    title,
    "slug": slug.current,
    content
  }
`

// Utility functions for common operations
export const sanityUtils = {
  // Fetch all projects
  async getAllProjects(): Promise<Project[]> {
    return await sanityClient.fetch(getAllProjectsQuery)
  },
  async getProject(slug: string): Promise<Project | null> {
    return await sanityClient.fetch(getProjectQuery, { slug })
  },

  async getAllPages(): Promise<Page[]> {
    return await sanityClient.fetch(getAllPagesQuery)
  },

  async getPage(slug: string): Promise<Page | null> {
    return await sanityClient.fetch(getPageQuery, { slug })
  }
}

// Export individual functions for convenience
export const {
  getAllProjects,
  getProject,
  getAllPages,
  getPage
} = sanityUtils