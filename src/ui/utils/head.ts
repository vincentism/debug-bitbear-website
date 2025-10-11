"use client";

import { Title } from "@/src/types/constant";
import { useEffect } from "react";

export function useTitle(title: string) {
  const websiteTitle = Title;
  useEffect(() => {
    let t = `${title} - ${websiteTitle}`;
    if (title.length === 0) {
      t = websiteTitle;
    }
    window.document.title = t;
  });
}
