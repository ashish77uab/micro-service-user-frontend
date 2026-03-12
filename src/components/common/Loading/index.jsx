import React from "react";

const Loading = ({ loadingContainerClass, minHeight = "screen" }) => {
  return (
    <div
      className={`${loadingContainerClass} min-h-${minHeight} flex items-center justify-center bg-light`}
      aria-live="polite"
      role="status"
    >
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-primary opacity-20" />
        <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-[spin_1.2s_linear_infinite]" />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loading;
