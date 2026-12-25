// Runs only for the Search Console file. Cloudflare would otherwise redirect
// /google….html to the address without .html, which can break verification.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    url.pathname = url.pathname.replace(/\.html$/, "");
    return env.ASSETS.fetch(new Request(url, request));
  },
};
