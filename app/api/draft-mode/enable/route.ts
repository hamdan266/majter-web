import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { NextResponse } from "next/server";
import { client } from "@/sanity/lib/client";

const readToken = process.env.SANITY_API_READ_TOKEN;

const enableDraftMode = readToken
  ? defineEnableDraftMode({
      client: client.withConfig({ token: readToken, useCdn: false }),
    })
  : null;

export async function GET(request: Request) {
  if (!readToken) {
    return NextResponse.json(
      { message: "Draft preview is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  return enableDraftMode!.GET(request);
}
