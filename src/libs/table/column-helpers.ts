import type { ColumnDef } from '@tanstack/vue-table';

export function createColumn<T>(
  accessorKey: keyof T,
  header: string,
  options?: Partial<ColumnDef<T>>
): ColumnDef<T> {
  return {
    accessorKey: accessorKey as string,
    header,
    ...options,
  };
}

export function createSortableColumn<T>(
  accessorKey: keyof T,
  header: string,
  options?: Partial<ColumnDef<T>>
): ColumnDef<T> {
  return createColumn(accessorKey, header, {
    enableSorting: true,
    ...options,
  });
}
