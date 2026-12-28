import { useEffect, useState } from "react";

const DAY_NAV_DESKTOP = "(min-width: 64rem)";
export function useDesktopDayNav() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.(DAY_NAV_DESKTOP).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(DAY_NAV_DESKTOP);
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return isDesktop;
}
