import { defineField, defineType, defineArrayMember } from "sanity";

export const product = defineType({
  name: "product",
  title: "Products",
  type: "document",

  groups: [
    { name: "general", title: "General", default: true },
    { name: "specifications", title: "Specifications" },
    { name: "media", title: "Media & Documents" },
    { name: "seo", title: "SEO" },
  ],

  fields: [
    // ==========================================
    // GENERAL
    // ==========================================

    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      group: "general",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "general",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Product Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "general",
    }),

    defineField({
      name: "productCode",
      title: "Product Code",
      type: "string",
      group: "general",
    }),

    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      rows: 3,
      group: "general",
    }),

    defineField({
      name: "description",
      title: "Full Description",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
      group: "general",
    }),

    defineField({
      name: "featured",
      title: "Featured Product",
      type: "boolean",
      initialValue: false,
      group: "general",
    }),

    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      group: "general",
    }),

    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      group: "general",
    }),

    // Compatibility with existing documents.
    // Keep this field hidden to preserve old data.
    defineField({
      name: "title",
      title: "Legacy Product Title",
      type: "string",
      hidden: true,
    }),

    // ==========================================
    // SPECIFICATIONS
    // ==========================================

    defineField({
      name: "diameterInch",
      title: "Diameter (Inch)",
      type: "number",
      group: "specifications",
      validation: (Rule) => Rule.positive(),
    }),

    defineField({
      name: "airflowPerformance",
      title: "Airflow Performance",
      type: "array",
      group: "specifications",
      of: [
        defineArrayMember({
          type: "object",
          name: "airflowCondition",
          title: "Airflow Data",

          fields: [
            defineField({
              name: "windSpeed",
              title: "Wind Speed",
              type: "number",
              validation: (Rule) => Rule.required().positive(),
            }),

            defineField({
              name: "airflowCapacity",
              title: "Airflow Capacity",
              type: "number",
              validation: (Rule) => Rule.required().positive(),
            }),
          ],

          preview: {
            select: {
              windSpeed: "windSpeed",
              airflow: "airflowCapacity",
            },

            prepare({ windSpeed, airflow }) {
              return {
                title: `${windSpeed ?? "-"} m/s`,
                subtitle: `${airflow?.toLocaleString("en-US") ?? "-"} m³/hour`,
              };
            },
          },
        }),
      ],
    }),

    defineField({
      name: "material",
      title: "Material",
      type: "string",
      group: "specifications",
    }),

    defineField({
      name: "adaptorDiameterInch",
      title: "Adaptor Diameter (Inch)",
      type: "number",
      group: "specifications",
    }),

    defineField({
      name: "adaptorMaterial",
      title: "Adaptor Material",
      type: "string",
      group: "specifications",
    }),

    defineField({
      name: "fanSystem",
      title: "Fan System",
      type: "string",
      group: "specifications",
    }),

    defineField({
      name: "headMaterial",
      title: "Head Material",
      type: "string",
      group: "specifications",
    }),

    defineField({
      name: "weightKg",
      title: "Weight",
      type: "number",
      group: "specifications",
      validation: (Rule) => Rule.positive(),
    }),

    defineField({
      name: "technicalSpecifications",
      title: "Additional Technical Specifications",
      type: "array",
      group: "specifications",

      of: [
        defineArrayMember({
          type: "object",
          name: "technicalSpecification",

          fields: [
            defineField({
              name: "name",
              title: "Specification Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: "value",
              title: "Value",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: "unit",
              title: "Unit",
              type: "string",
            }),
          ],

          preview: {
            select: {
              title: "name",
              subtitle: "value",
            },
          },
        }),
      ],
    }),

    // ==========================================
    // MEDIA & DOCUMENTS
    // ==========================================

    defineField({
      name: "mainImage",
      title: "Main Product Image",
      type: "image",
      group: "media",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "gallery",
      title: "Product Gallery",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          options: {
            hotspot: true,
          },
        }),
      ],
    }),

    defineField({
      name: "brochure",
      title: "Product Brochure (PDF)",
      type: "file",
      group: "media",
      options: {
        accept: ".pdf",
      },
    }),

    // ==========================================
    // SEO
    // ==========================================

    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      group: "seo",
    }),

    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
      group: "seo",
    }),
  ],

  preview: {
    select: {
      title: "name",
      subtitle: "diameterInch",
      media: "mainImage",
    },

    prepare({ title, subtitle, media }) {
      return {
        title: title || "Untitled Product",
        subtitle: subtitle ? `${subtitle} Inch` : "No diameter specified",
        media,
      };
    },
  },
});
