import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { pageHead } from "@/lib/seo";
import {
  BLUEPRINT_CSS,
  BLUEPRINT_HTML,
  BLUEPRINT_JS,
} from "@/lib/blueprint-page";

/*
 * Copy of the GHL "blueprint" survey landing page (firm.shorecrest.co/blueprint)
 * without the client results section. The markup, styles and survey script live
 * in src/lib/blueprint-page.ts; the script posts submissions to the same GHL
 * webhook and sends qualified leads to the same results page.
 */
export const Route = createFileRoute("/blueprint")({
  head: () =>
    pageHead({
      title: "Get A Custom AI Plan | Shorecrest Digital",
      description:
        "Answer a 15-second survey and get a custom plan to bring more clients to your tax or accounting firm.",
      path: "/blueprint",
    }),
  component: BlueprintPage,
});

function BlueprintPage() {
  // Scripts inside injected HTML never run, so the survey script is added here.
  useEffect(() => {
    const script = document.createElement("script");
    script.text = BLUEPRINT_JS;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <main>
      <style dangerouslySetInnerHTML={{ __html: BLUEPRINT_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: BLUEPRINT_HTML }} />
    </main>
  );
}
