import { createServerFn } from "@tanstack/react-start";

/** GA4 property for shorecrest.co. The loader in src/routes/__root.tsx adds the tag to every page. */
const GA4_MEASUREMENT_ID = "G-55JHYC5YTJ";

export const getGaMeasurementId = createServerFn({ method: "GET" }).handler(
  async () => {
    return GA4_MEASUREMENT_ID;
  },
);
