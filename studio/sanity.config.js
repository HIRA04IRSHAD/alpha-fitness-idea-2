import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {projectId, dataset} from './sanity.project.js'
import {schemaTypes} from './schemaTypes/index.js'
import {structure, singletonTypes} from './structure.js'

export default defineConfig({
  name: 'default',
  title: 'Alpha Fitness',
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool()],
  schema: {
    types: schemaTypes,
    // Settings, Trainer and Contact exist once, so they can't be created again
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (actions, {schemaType}) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({action}) => !['unpublish', 'delete', 'duplicate'].includes(action))
        : actions,
  },
})
