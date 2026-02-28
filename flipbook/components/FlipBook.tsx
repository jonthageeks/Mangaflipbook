"use client";
import React from "react";
import { motion } from "framer-motion";
import { useFlipbookStore } from "../hooks/useFlipbookStore";
import { PageCanvas } from "./PageCanvas";
import { cn } from "../lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function FlipBook({
  editable = true,
  className = "",
}: {
  editable?: boolean;
  className?: string;
}) {
  const { pages, current, next, prev, isRTL } = useFlipbookStore((s) => ({
    pages: s.pages,
    current: s.current,
    next: s.next,
    prev: s.prev,
    isRTL: s.isRTL,
  }));

  const page = pages[current];

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <div className="absolute left-2 top-2 z-10 text-xs bg-black text-white px-2 py-1 rounded">
        {isRTL ? "Right-to-Left" : "Left-to-Right"} · Page {current + 1} / {pages.length}
      </div>

      <button onClick={isRTL ? next : prev} className="nav-btn left-2" aria-label="Previous">
        <ChevronLeft />
      </button>
      <button onClick={isRTL ? prev : next} className="nav-btn right-2" aria-label="Next">
        <ChevronRight />
      </button>

      <motion.div
        key={page?.id}
        initial={{ rotateY: isRTL ? -180 : 180, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        exit={{ rotateY: isRTL ? 180 : -180, opacity: 0 }}
        transition={{ type: "tween", duration: 0.45 }}
        className="book-perspective w-full h-full grid place-items-center"
      >
        <div className="page-shadow">
          <PageCanvas pageId={page?.id} editable={editable} />
        </div>
      </motion.div>
    </div>
  );
}