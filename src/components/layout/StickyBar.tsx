"use client";

import { useEffect, useState } from "react";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { whatsappMessages } from "@/data/site";
import { cn } from "@/lib/cn";

/** Phones only: keeps the next step in reach, and hides whenever a form is on screen. */
export function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    });
    document.querySelectorAll("[data-enquiry-form]").forEach((form) => observer.observe(form));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-line bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-200 lg:hidden",
        !visible && "translate-y-full",
      )}
    >
      <a
        href="#enquire"
        className="flex h-[3.25rem] flex-1 items-center justify-center rounded-control bg-ink font-bold text-white"
      >
        See my estimate
      </a>
      <WhatsAppLink
        message={whatsappMessages.general}
        label="WhatsApp us"
        iconSize={26}
        className="grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-control border-2 border-line"
      />
    </div>
  );
}
