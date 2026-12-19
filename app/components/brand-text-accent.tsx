"use client";
import { useEffect } from "react";

/** Color only the Ai suffix without replacing DOM nodes or changing accessible text. */
export default function BrandTextAccent() {
  useEffect(() => {
    if (!("highlights" in CSS) || !("Highlight" in window)) return;
    let frame = 0;
    const update = () => {
      const ranges: Range[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        if (node.parentElement?.closest("script,style,textarea,input,pre,code,svg,[contenteditable]")) continue;
        const text = node.textContent || "";
        for (const match of text.matchAll(/centofai/gi)) {
          const range = document.createRange();
          range.setStart(node, match.index + 6);
          range.setEnd(node, match.index + 8);
          ranges.push(range);
        }
      }
      CSS.highlights.set("centof-brand-ai", new Highlight(...ranges));
    };
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    });
    update();
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => { observer.disconnect(); cancelAnimationFrame(frame); CSS.highlights.delete("centof-brand-ai"); };
  }, []);
  return null;
}
