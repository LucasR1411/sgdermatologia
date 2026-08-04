import { MessageCircle } from "lucide-react";
import { useLeadDialog } from "@/components/lead-dialog";
import { Button } from "@/components/ui/button";

export function MobileCta() {
  const { open } = useLeadDialog();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3 backdrop-blur lg:hidden">
      <Button
        className="min-h-12 w-full gap-2"
        onClick={() => open({ source: "mobile_sticky" })}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        Agendar pelo WhatsApp
      </Button>
    </div>
  );
}
