import type { NextConfig } from "next";

// Sent on every response. The site loads nothing from third parties, so these are
// all "stop doing the risky thing by default" headers with no capability removed
// that the site actually uses. Vercel already sends HSTS, so it is not repeated here.
const securityHeaders = [
  // Never let the browser re-interpret a response as a type it was not served as.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites learn where a visit came from, not which page of this site.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Nothing should frame the portfolio; this is the clickjacking cover for browsers
  // that ignore the CSP frame-ancestors directive below.
  { key: "X-Frame-Options", value: "DENY" },
  // The site asks for no device permissions, so the browser refuses them outright.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Keep the page's browsing context to itself, so a window it opens cannot reach back
  // into it through window.opener.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Deliberately limited to directives that cannot break rendering: no script-src or
  // style-src here, because the app ships inline bootstrap scripts and adding those
  // directives without nonces would either break the page or mean 'unsafe-inline'.
  // What is left blocks framing, plugin content, base-tag injection and form hijacking.
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  // Do not advertise the framework and version in every response.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: '/projects',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/projects/:slug',
        destination: '/work/:slug',
        permanent: true,
      },
      {
        // Old résumé URL; the file now lives at one path only.
        source: '/assets/resume.pdf',
        destination: '/assets/Mitul_Bhatia_Resume.pdf',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
