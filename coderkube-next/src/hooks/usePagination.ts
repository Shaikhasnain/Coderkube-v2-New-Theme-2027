"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

interface UsePaginationOptions {
  pageSize: number;
  scrollTarget?: string;
}

export function usePagination<T>(
  items: readonly T[],
  { pageSize, scrollTarget }: UsePaginationOptions
) {
  const { scrollToTarget } = useSmoothScroll();
  const [page, setPage] = useState(1);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(page, totalPages);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, currentPage, pageSize]);

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  const goToPage = useCallback(
    (nextPage: number) => {
      const clamped = Math.max(1, Math.min(nextPage, totalPages));
      setPage(clamped);
      if (scrollTarget) {
        scrollToTarget(scrollTarget, { offset: -84, duration: 0.85 });
      }
      window.setTimeout(() => ScrollTrigger.refresh(), 160);
    },
    [totalPages, scrollTarget, scrollToTarget]
  );

  const resetPage = useCallback(() => {
    setPage(1);
    window.setTimeout(() => ScrollTrigger.refresh(), 140);
  }, []);

  return {
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    paginatedItems,
    goToPage,
    resetPage,
  };
}
