export const useDataTable = <T extends Record<string, any>>(
  props: {
    currentPage: number;
    totalPages: number;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
    onDelete?: (row: T) => void;
  },
  emit: {
    (e: 'delete', row: T): void;
    (e: 'page-change', page: number): void;
    (e: 'page-size-change', size: number): void;
  }
) => {
  const handleDelete = (row: T) => {
    emit('delete', row);
    props.onDelete?.(row);
  };

  const handlePageChange = (page: number) => {
    emit('page-change', page);
    props.onPageChange?.(page);
  };

  const handlePageSizeChange = (size: number) => {
    emit('page-size-change', size);
    props.onPageSizeChange?.(size);
  };

  const handlePrevious = () => {
    if (props.currentPage > 1) {
      handlePageChange(props.currentPage - 1);
    }
  };

  const handleNext = () => {
    if (props.currentPage < props.totalPages) {
      handlePageChange(props.currentPage + 1);
    }
  };

  const handlePageSizeSelect = (event: Event) => {
    const target = event.target as HTMLSelectElement;
    handlePageSizeChange(Number(target.value));
  };

  return {
    handleDelete,
    handlePageChange,
    handlePageSizeChange,
    handlePrevious,
    handleNext,
    handlePageSizeSelect,
  };
};
