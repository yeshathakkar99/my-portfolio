import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemas} from './sanity/schemas'

const config = defineConfig({
    title: 'My Portfolio',
    projectId: 'xqif57nh',
    dataset: 'production',
    apiVersion: '2025-08-13',
    basePath: '/admin',
    plugins: [structureTool()],
    schema: {
        types: schemas,
    },
})

export default config