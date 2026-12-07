import { createFileRoute } from "@tanstack/react-router";

import { fetchAllPosts } from "@/lib/dex.server";
import { buildLlmsTxt, TEXT_HEADERS } from "@/lib/llms";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        // Os artigos do blog entram quando o Dex responde; se falhar, o resumo sai sem eles.
        const posts = await fetchAllPosts().catch((e) => {
          console.error(e);
          return [];
        });
        return new Response(buildLlmsTxt(posts), { headers: TEXT_HEADERS });
      },
    },
  },
});
