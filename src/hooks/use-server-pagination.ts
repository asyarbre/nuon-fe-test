"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface PaginationParams {
  skip: number;
  limit: number;
  total: number;
}

interface PaginationControls {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  canPreviousPage: boolean;
  canNextPage: boolean;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  previousPage: () => void;
  nextPage: () => void;
  firstPage: () => void;
  lastPage: () => void;
}

export function useServerPagination({
  skip,
  limit,
  total,
}: PaginationParams): PaginationControls {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = Math.floor(skip / limit) + 1;
  const totalPages = Math.ceil(total / limit);
  const canPreviousPage = currentPage > 1;
  const canNextPage = currentPage < totalPages;

  const updateUrl = useCallback(
    (newSkip: number, newLimit: number) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("skip", newSkip.toString());
      params.set("limit", newLimit.toString());
      router.push(`?${params.toString()}`);
    },
    [router, searchParams],
  );

  const setPage = useCallback(
    (page: number) => {
      const newSkip = (page - 1) * limit;
      updateUrl(newSkip, limit);
    },
    [limit, updateUrl],
  );

  const setPageSize = useCallback(
    (pageSize: number) => {
      const newSkip = 0; // Reset to first page when changing page size
      updateUrl(newSkip, pageSize);
    },
    [updateUrl],
  );

  const previousPage = useCallback(() => {
    if (canPreviousPage) {
      setPage(currentPage - 1);
    }
  }, [canPreviousPage, currentPage, setPage]);

  const nextPage = useCallback(() => {
    if (canNextPage) {
      setPage(currentPage + 1);
    }
  }, [canNextPage, currentPage, setPage]);

  const firstPage = useCallback(() => {
    setPage(1);
  }, [setPage]);

  const lastPage = useCallback(() => {
    setPage(totalPages);
  }, [setPage, totalPages]);

  return {
    currentPage,
    totalPages,
    pageSize: limit,
    canPreviousPage,
    canNextPage,
    setPage,
    setPageSize,
    previousPage,
    nextPage,
    firstPage,
    lastPage,
  };
}
