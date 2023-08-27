import { GETLookUpResponse } from "@/types/api/lookup";
import { NextResponse } from "next/server";

const AUTO_COMPLETE_URI = "https://autocomplete.search.hereapi.com/v1/lookup";
const API_KEY = process.env.HERE_API_KEY || "";

export async function GET(request: Request) {
  console.log("/lookup start");
  const { searchParams } = new URL(request.url);
  const _URL = new URL(AUTO_COMPLETE_URI);

  searchParams.get("id") && _URL.searchParams.set("id", searchParams.get("id") || "");
  _URL.searchParams.set("apiKey", API_KEY);

  console.log("/lookup sending", _URL);

  const data = await fetch(_URL).then((res) => res.json());

  console.log("/lookup end", data);

  return NextResponse.json(data);
}
