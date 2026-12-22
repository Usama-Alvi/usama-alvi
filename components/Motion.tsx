"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { initMotion } from "@/lib/motion";

/** Boots the motion engine on every page and renders the custom cursor. */
export default function Motion() {
  const pathname = usePathname();
  useEffect(() => initMotion(), [pathname]);
  return (
    <div className="cursor" data-cursor-el aria-hidden>
      <span />
    </div>
  );
}
