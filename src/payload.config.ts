import { buildConfig } from 'payload'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

// Import from backend/
import { Users } from '@backend/payload/collections/Users'
import { Organizations } from '@backend/payload/collections/Organizations'
import { Courses } from '@backend/payload/collections/Courses'
import { Lessons } from '@backend/payload/collections/Lessons'
import { Enrollments } from '@backend/payload/collections/Enrollments'
import { Media } from '@backend/payload/collections/Media'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Organizations,
    Courses,
    Lessons,
    Enrollments,
    Media,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
})