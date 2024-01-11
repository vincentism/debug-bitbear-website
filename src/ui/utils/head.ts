import { useEffect } from "react";

export function useTitle(title: string) {
  useEffect(() => {
    let t = `${title} - ${(window as any).Title}`;
    if (title.length === 0) {
      t = (window as any).Title;
    }
    window.document.title = t;
  }, []);
}
