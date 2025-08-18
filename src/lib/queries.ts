// GROQ queries for retrieving model documents from Sanity.

// Fetch all models sorted by name. Returns the name, slug (as string),
// introductory text, nationality, residence and photo asset.
export const MODELOS_ALL = `
*[_type == "modelo"]{
  name,
  "slug": slug.current,
  intro,
  nationality,
  resides,
  photo
} | order(name asc)
`

// Fetch a single model by slug. Returns null if no model is found.
export const MODELO_BY_SLUG = `
*[_type == "modelo" && slug.current == $slug][0]{
  name,
  "slug": slug.current,
  intro,
  nationality,
  resides,
  photo
}
`