import React from 'react'

export default function Banner() {
  return (
    <div className="p-4 lg:p-0 w-full h-full">
      <img
        src="/assets/images/webp/streamDFSBanner.webp"
        alt="Stream DFS Banner"
        fetchPriority="high"
        decoding="sync"
        loading="eager"
        width="1920"
        height="415"
        className="rounded-[0.875rem] overflow-hidden min-h-[25.938rem] max-sm:min-h-[10.75rem] max-sm:!h-[10.75rem] w-full object-cover"
        // Add onLoad to potentially help with LCP measurement
        onLoad={() => {
          // Banner loaded - this could be used for performance tracking
          if (window.performance && window.performance.mark) {
            window.performance.mark('banner-loaded');
          }
        }}
      />
    </div>
  )
}
