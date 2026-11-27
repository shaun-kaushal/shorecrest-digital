import { createFileRoute, redirect } from "@tanstack/react-router";

// The products overview page has been retired; send old links to the homepage.
export const Route = createFileRoute("/services/")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true, statusCode: 301 });
  },
});
