import { createFileRoute } from "@tanstack/react-router";

import { buildLlmsFullTxt, TEXT_HEADERS } from "@/lib/llms";

export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: () => new Response(buildLlmsFullTxt(), { headers: TEXT_HEADERS }),
    },
  },
});
