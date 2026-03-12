// hooks/useIsMobile.js
import { useEffect, useState } from "react";

const useIsMobile = (breakpoint = 991.98) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkIsMobile = () => setIsMobile(window.innerWidth < breakpoint);

        checkIsMobile(); // check on mount
        window.addEventListener("resize", checkIsMobile);
        return () => window.removeEventListener("resize", checkIsMobile);
    }, [breakpoint]);

    return isMobile;
};

export default useIsMobile;
