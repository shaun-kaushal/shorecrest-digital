import { createFileRoute, redirect } from "@tanstack/react-router";

// ClientSurge has been retired; send old links to the homepage.
export const Route = createFileRoute("/services/growth")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true, statusCode: 301 });
  },
});
