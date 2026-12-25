import { createFileRoute, redirect } from "@tanstack/react-router";

// Renamed to /services/seo; send old links there.
export const Route = createFileRoute("/services/google-seo")({
  beforeLoad: () => {
    throw redirect({ to: "/services/seo", replace: true, statusCode: 301 });
  },
});
