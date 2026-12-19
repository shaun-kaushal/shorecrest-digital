import { createFileRoute, redirect } from "@tanstack/react-router";

// Nuborrow case study removed (not an accounting firm); send old links to results.
export const Route = createFileRoute("/results/nuborrow")({
  beforeLoad: () => {
    throw redirect({ to: "/results", replace: true, statusCode: 301 });
  },
});
