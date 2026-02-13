/**
 * Modelos de UI
 * Basado en el proyecto React (cristian-aguilar)
 */
export interface PaginationOptions {
  pageSize: number;
  currentPage: number;
  totalItems: number;
}

export interface FilterOptions {
  searchTerm: string;
}

export const PAGE_SIZE_OPTIONS = [5, 10, 20] as const;
export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];
