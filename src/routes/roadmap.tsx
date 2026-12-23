import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { pageHead } from "@/lib/seo";
import { ROADMAP_CSS, ROADMAP_HTML, ROADMAP_JS } from "@/lib/roadmap-page";

/*
 * Personalized results page for the /blueprint survey. One page for everyone:
 * a monthly budget under $1,500 sees the "what we suggest" content, anything
 * higher sees the custom plan. The markup, styles and script live in
 * src/lib/roadmap-page.ts and read the answers the survey saved in the browser.
 */
export const Route = createFileRoute("/roadmap")({
  head: () =>
    pageHead({
      title: "Your Custom Plan | Shorecrest Digital",
      description:
        "Your personalized marketing plan for your tax or accounting firm.",
      path: "/roadmap",
      noindex: true,
    }),
  component: RoadmapPage,
});

function RoadmapPage() {
  // Scripts inside injected HTML never run, so the page script is added here.
  useEffect(() => {
    const script = document.createElement("script");
    script.text = ROADMAP_JS;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <main>
      <style dangerouslySetInnerHTML={{ __html: ROADMAP_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: ROADMAP_HTML }} />
    </main>
  );
}
