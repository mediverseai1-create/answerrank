// Public origin of the request. Behind a hosting proxy, req.url can report localhost.
export function publicOrigin(req: Request) {
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (site && !/localhost|127\.0\.0\.1|example\.com/.test(site)) return new URL(site).origin;
  const url = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || url.host;
  const proto = req.headers.get("x-forwarded-proto") || (/^(localhost|127\.)/.test(host) ? "http" : "https");
  return `${proto.split(",")[0]}://${host.split(",")[0].trim()}`;
}
