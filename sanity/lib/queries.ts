import { defineQuery } from "next-sanity";

export const PRODUCT_CATALOG_QUERY = defineQuery(`
  *[_type == "product"] | order(order asc, name asc, _id asc) {
    _id,
    name,
    productCode,
    shortDescription,
    diameterInch,
    "slug": slug.current,
    "category": category->{
      title,
      "slug": slug.current
    },
    mainImage {
      asset->{
        _id
      },
      alt,
      hotspot,
      crop
    }
  }
`);

export const FEATURED_PRODUCT_QUERY = defineQuery(`
  *[_type == "product" && featured == true]
    | order(order asc, name asc, _id asc)[0] {
      _id,
      name,
      productCode,
      shortDescription,
      "slug": slug.current,
      "category": category->title,
      mainImage {
        asset->{_id},
        alt,
        hotspot,
        crop
      }
    }
`);

export const FEATURED_PRODUCT_ENGINEERING_QUERY = defineQuery(`
  *[_type == "product" && featured == true]
    | order(order asc, name asc, _id asc)[0] {
      _id,
      name,
      productCode,
      diameterInch,
      airflowPerformance[]{_key, windSpeed, airflowCapacity},
      material,
      adaptorDiameterInch,
      adaptorMaterial,
      fanSystem,
      headMaterial,
      weightKg
    }
`);

export const PRODUCT_SLUGS_QUERY = defineQuery(`
  *[_type == "product" && defined(slug.current)]{
    "slug": slug.current
  }
`);

export const PRODUCT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "product" && slug.current == $slug][0]{
    _id,
    name,
    productCode,
    shortDescription,
    description[]{
      _key,
      _type,
      style,
      listItem,
      children[]{_key, _type, text, marks},
      markDefs[]{_key, _type, href}
    },
    "slug": slug.current,
    "category": category->{title, "slug": slug.current},
    diameterInch,
    airflowPerformance[]{_key, windSpeed, airflowCapacity},
    material,
    adaptorDiameterInch,
    adaptorMaterial,
    fanSystem,
    headMaterial,
    weightKg,
    technicalSpecifications[]{_key, name, value, unit},
    mainImage{asset->{_id}, alt, hotspot, crop},
    gallery[]{asset->{_id}, alt, hotspot, crop},
    "brochureUrl": brochure.asset->url,
    seoTitle,
    seoDescription
  }
`);

export const PORTFOLIO_PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && published == true && defined(slug.current)]
    | order(coalesce(displayOrder, 999999) asc, projectDate desc, title asc, _id asc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      projectCategory,
      location,
      projectDate,
      coverImage{asset->{_id}, alt, hotspot, crop},
      "seo": seo{metaTitle, metaDescription}
    }
`);

export const PORTFOLIO_PROJECTS_PREVIEW_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]
    | order(coalesce(displayOrder, 999999) asc, projectDate desc, title asc, _id asc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      projectCategory,
      location,
      projectDate,
      coverImage{asset->{_id}, alt, hotspot, crop},
      "seo": seo{metaTitle, metaDescription}
    }
`);

export const PORTFOLIO_PROJECT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "project" && published == true && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    projectCategory,
    description[]{
      _key,
      _type,
      style,
      listItem,
      children[]{_key, _type, text, marks},
      markDefs[]{_key, _type, href}
    },
    location,
    projectDate,
    coverImage{asset->{_id}, alt, hotspot, crop},
    gallery[]{_key, asset->{_id}, alt, caption, hotspot, crop},
    products[]->{_id, name, productCode, "slug": slug.current},
    seo{
      metaTitle,
      metaDescription,
      openGraphImage{asset->{_id}, alt, hotspot, crop}
    }
  }
`);

export const PORTFOLIO_PROJECT_BY_SLUG_PREVIEW_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    projectCategory,
    description[]{
      _key,
      _type,
      style,
      listItem,
      children[]{_key, _type, text, marks},
      markDefs[]{_key, _type, href}
    },
    location,
    projectDate,
    coverImage{asset->{_id}, alt, hotspot, crop},
    gallery[]{_key, asset->{_id}, alt, caption, hotspot, crop},
    products[]->{_id, name, productCode, "slug": slug.current},
    seo{
      metaTitle,
      metaDescription,
      openGraphImage{asset->{_id}, alt, hotspot, crop}
    }
  }
`);
