"use client";

/**
 * Configuration for Sanity Studio mounted at:
 * /app/studio/[[...tool]]/page.tsx
 */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { defineLocations, presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, projectId } from "./sanity/env";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

const previewSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default defineConfig({
  name: "majter",
  title: "MAJTER CMS",

  basePath: "/studio",

  projectId,
  dataset,

  schema,

  plugins: [
    structureTool({ structure }),
    presentationTool({
      previewUrl: {
        initial: previewSiteUrl,
        previewMode: {
          enable: "/api/draft-mode/enable",
          shareAccess: false,
        },
      },
      allowOrigins: [new URL(previewSiteUrl).origin],
      resolve: {
        mainDocuments: [
          {
            route: "/portfolio/:slug",
            filter: '_type == "project" && slug.current == $slug',
            params: ({ params }) => ({ slug: params.slug }),
          },
        ],
        locations: {
          project: defineLocations({
            select: { title: "title", slug: "slug.current" },
            resolve: (document) => {
              const locations = [{ title: "Portfolio", href: "/portfolio" }];
              if (document?.slug) {
                locations.push({
                  title: document.title || "Detail proyek",
                  href: `/portfolio/${document.slug}`,
                });
              }
              return { locations };
            },
          }),
        },
      },
    }),
    visionTool({
      defaultApiVersion: apiVersion,
    }),
  ],
});
