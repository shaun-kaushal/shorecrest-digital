import { createFileRoute, redirect } from "@tanstack/react-router";

// ClientForge has been retired; send old links to the homepage.
export const Route = createFileRoute("/services/scaling")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true, statusCode: 301 });
  },
});
