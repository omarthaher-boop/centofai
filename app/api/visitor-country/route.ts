import { firstValidCountry } from "../../language-routing";

type CloudflareRequest = Request & {
  cf?: { country?: string };
};

export async function GET(request: Request) {
  const cloudflareRequest = request as CloudflareRequest;
  const country = firstValidCountry([
    cloudflareRequest.cf?.country,
    request.headers.get("cf-ipcountry"),
    request.headers.get("x-vercel-ip-country"),
    request.headers.get("cloudfront-viewer-country"),
    request.headers.get("x-country-code"),
    request.headers.get("x-geo-country"),
    request.headers.get("x-country"),
  ]);

  return Response.json(
    { country },
    { headers: { "cache-control": "private, no-store, max-age=0" } },
  );
}
