import { createClient } from '@sanity/client'

// A thin wrapper around the Sanity client. This client reads its
// configuration from environment variables so you can keep secrets out of
// your source code. When deploying on Netlify you should define
// SANITY_PROJECT_ID, SANITY_DATASET and optionally SANITY_API_VERSION in
// your site’s environment settings. During local development you can
// create a `.env` file with these variables.

export const sanity = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID as string,
  dataset: import.meta.env.SANITY_DATASET as string,
  apiVersion: (import.meta.env.SANITY_API_VERSION as string) ?? '2024-01-01',
  useCdn: true,
})