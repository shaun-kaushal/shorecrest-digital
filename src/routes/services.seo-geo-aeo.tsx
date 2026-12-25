import { createFileRoute, redirect } from "@tanstack/react-router";

// SEO / GEO / AEO was split into Google SEO and GEO (AI SEO); send old links to SEO.
export const Route = createFileRoute("/services/seo-geo-aeo")({
  beforeLoad: () => {
    throw redirect({ to: "/services/seo", replace: true, statusCode: 301 });
  },
});
