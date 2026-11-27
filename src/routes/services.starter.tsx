import { createFileRoute, redirect } from "@tanstack/react-router";

// LeadFirm AI has been retired; send old links to the homepage.
export const Route = createFileRoute("/services/starter")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true, statusCode: 301 });
  },
});
