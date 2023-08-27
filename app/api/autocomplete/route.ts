import { NextResponse } from "next/server";

const AUTO_COMPLETE_URI = "https://autocomplete.search.hereapi.com/v1/autocomplete";
const API_KEY = process.env.HERE_API_KEY || "";

export async function GET(request: Request) {
  console.log("/autocomplete start", request.url);
  const { searchParams } = new URL(request.url);
  const _URL = new URL(AUTO_COMPLETE_URI);

  searchParams.get("q") && _URL.searchParams.set("q", searchParams.get("q") || "");
  searchParams.get("types") && _URL.searchParams.set("types", searchParams.get("types") || "");
  searchParams.get("lang") && _URL.searchParams.set("lang", searchParams.get("lang") || "");
  searchParams.get("in") && _URL.searchParams.set("in", searchParams.get("in") || "");
  _URL.searchParams.set("apiKey", API_KEY);

  console.log("/autocomplete sending", _URL);

  const data = await fetch(_URL).then((res) => res.json());

  console.log("/autocomplete end", data);

  return NextResponse.json(data);
}
