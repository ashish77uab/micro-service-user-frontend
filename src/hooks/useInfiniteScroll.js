
// ============================================
// 1. useInfiniteScroll.js - FIXED VERSION
// ============================================
import { useEffect, useRef, useCallback } from 'react';

export const useInfiniteScroll = ({
  loading,
  hasMore,
  onLoadMore,
  threshold = 200,
  root = null, // Add root parameter
}) => {
  const observerRef = useRef(null);
  const loadingRef = useRef(loading);
  const hasMoreRef = useRef(hasMore);

  // Keep refs in sync
  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  const lastElementRef = useCallback(
    (node) => {
      // Disconnect previous observer
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      // Don't observe if loading or no more data
      if (loadingRef.current || !hasMoreRef.current) {
        return;
      }

      // Create new Intersection Observer
      observerRef.current = new IntersectionObserver(
        (entries) => {


          if (entries[0].isIntersecting && hasMoreRef.current && !loadingRef.current) {
            onLoadMore();
          }
        },
        {
          root: root, // Use the scrolling container
          rootMargin: `${threshold}px`,
          threshold: 0.1,
        }
      );

      // Start observing
      if (node) {
        observerRef.current.observe(node);
      }
    },
    [hasMore, onLoadMore, threshold, root]
  );

  // Cleanup
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return lastElementRef;
};