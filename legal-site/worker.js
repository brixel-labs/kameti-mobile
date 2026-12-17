// Serves this site on its brixellabs.ca address and redirects the old
// fhbtechservices.com address to the same path there.
//
// KEEP_ON_OLD_HOST lists paths the old address must go on serving itself
// (see wrangler.jsonc). An entry ending in "/" matches everything below it.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === env.OLD_HOST) {
      const keep = env.KEEP_ON_OLD_HOST.some((path) =>
        path.endsWith("/") ? url.pathname.startsWith(path) : url.pathname === path,
      );
      if (!keep) {
        return Response.redirect(`https://${env.NEW_HOST}${url.pathname}${url.search}`, 301);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
