import { useState, useEffect } from 'react';

// mobile breakpoint based on tailwind standards
const MOBILE_BREAKPOINT = 768;

// useIsMobile hook for responsive sidebars
export function useIsMobile() {
  // define a state storing whether the device is mobile or not
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);

  // run a useEffect hook to get the viewport dimension
  useEffect(() => {
    // run a media query to get the device width
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

    // event listener for when the dimensions (may) change
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    // attach the event listener to media query list
    mql.addEventListener('change', onChange);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);

    // detach the event listener from the media query list
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isMobile;
}
