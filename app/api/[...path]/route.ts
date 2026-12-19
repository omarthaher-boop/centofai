function notFound() {
  return Response.json(
    { error: "api_route_not_found" },
    { status: 404, headers: { "cache-control": "no-store" } },
  );
}

export const GET = notFound;
export const HEAD = notFound;
export const POST = notFound;
export const PUT = notFound;
export const PATCH = notFound;
export const DELETE = notFound;
export const OPTIONS = notFound;
