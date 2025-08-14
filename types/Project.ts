import { Image, PortableTextBlock } from "sanity"

export type Project = {
    _id: string
    _createdAt: string
    _updatedAt: string
    _type: 'project'
    name: string
    slug: string
    image: Image
    url?: string
    content?: PortableTextBlock[]
  }