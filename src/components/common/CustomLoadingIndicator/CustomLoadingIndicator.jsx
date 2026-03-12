
import React from "react";
const CustomLoadingIndicator = React.memo(({classNames}) => (
  <div className={`w-full flex ${classNames} justify-center items-center py-8 col-span-full `}>
    <div className="flex space-x-2">
      <div
        className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
        style={{ animationDelay: "0ms" }}
      />
      <div
        className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
        style={{ animationDelay: "150ms" }}
      />
      <div
        className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
        style={{ animationDelay: "300ms" }}
      />
    </div>
  </div>
));
CustomLoadingIndicator.displayName = 'LoadingIndicator';
export default CustomLoadingIndicator