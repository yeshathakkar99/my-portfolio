
import { defineField, defineType } from "sanity";

export const projectSchema = defineType({
    name: 'project',
    title: 'Project',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            description: 'The title of the project'
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'name'
            }
        }),
        defineField({
            name: 'image',
            title: 'Image',
            type: 'image',
            description: 'The image of the project',
            options: {
                hotspot: true
            }
        }),
        defineField({
            name: 'url',
            title: 'URL',
            type: 'url',
            description: 'The URL of the project'
        }),
        defineField({
            name: 'content',
            title: 'Content',
            type: 'array',
            of: [{type: 'block'}]
        })
    ]
})