import { defineArrayMember, defineField, defineType } from "sanity";
import { PROJECT_CATEGORIES } from "./projectCategoryOptions";

const imageFields = [
  defineField({
    name: "alt",
    title: "Alternative Text",
    type: "string",
    description: "Deskripsikan isi gambar untuk aksesibilitas. Jangan mengulang caption.",
  }),
];

export const project = defineType({
  name: "project",
  title: "Portfolio Projects",
  type: "document",
  groups: [
    { name: "content", title: "Project Content", default: true },
    { name: "media", title: "Images" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short Description",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "projectCategory",
      title: "Project Category",
      type: "string",
      group: "content",
      description: "Kategori wajib dipilih untuk setiap proyek.",
      options: {
        list: PROJECT_CATEGORIES.map((category) => ({ title: category, value: category })),
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Project Description",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Number", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "url",
                    validation: (Rule) => Rule.uri({ scheme: ["http", "https", "mailto", "tel"] }),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "projectDate",
      title: "Project Date",
      type: "date",
      group: "content",
    }),
    defineField({
      name: "products",
      title: "Installed Products",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "reference", to: [{ type: "product" }] })],
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      group: "content",
    }),
    defineField({
      name: "published",
      title: "Published on Website",
      type: "boolean",
      initialValue: false,
      group: "content",
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      group: "media",
      options: { hotspot: true },
      fields: imageFields,
    }),
    defineField({
      name: "gallery",
      title: "Project Gallery",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            ...imageFields,
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO Metadata",
      type: "object",
      group: "seo",
      fields: [
        defineField({ name: "metaTitle", title: "Meta Title", type: "string" }),
        defineField({ name: "metaDescription", title: "Meta Description", type: "text", rows: 3 }),
        defineField({
          name: "openGraphImage",
          title: "Open Graph Image",
          type: "image",
          options: { hotspot: true },
          fields: imageFields,
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "location", category: "projectCategory", media: "coverImage" },
    prepare({ title, subtitle, category, media }) {
      return {
        title: title || "Untitled Project",
        subtitle: [category, subtitle].filter(Boolean).join(" / ") || "Portfolio Project",
        media,
      };
    },
  },
});
