export default {
  async fetch(request) {
    const url = new URL(request.url);

    // The image host serves individual R2 objects. Its bare root is not an
    // image object, so send visitors and crawlers to the main storefront.
    if (url.pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      return Response.redirect("https://onlyhers.in/", 301);
    }

    return new Response("Not found", {
      status: 404,
      headers: { "cache-control": "no-store" }
    });
  }
};
