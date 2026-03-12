import { Flame } from "lucide-react";
import { memo, useMemo } from "react";

const FirePointsBadge = memo(({ variant, points }) => {
    const formattedPoints = useMemo(() => {
      if (!points || points <= 0) return null;
  
      if (points >= 1000) {
        return `${(points / 1000).toFixed(1)}k`;
      }
  
      return points;
    }, [points]);
  
    if (variant !== "grid") return null;
    if (!formattedPoints) return null;
  
    return (
      <div
        className="absolute top-2 right-2 z-10 flex items-center
                   rounded-full px-1 py-0.5"
      >
        <Flame className="w-4 3-3 text-orange-500 fill-orange-500" />
        <span className="text-[14px] text-gray-900">{formattedPoints}</span>
      </div>
    );
  });


  export default FirePointsBadge;