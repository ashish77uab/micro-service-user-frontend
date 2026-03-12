import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

export const CustomTable = ({
  columns,
  data,
  tableBodyClass,
  tableRowsClass,
  loading = false,
  pagination = null,
  onPageChange = null,
  emptyMessage = "No data available"
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 bg-card">
        <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-20 bg-card rounded-xl">
        <p className="text-gray-500 text-lg font-medium">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl shadow-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-border bg-muted">
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={`py-4 px-6 text-xs font-bold text-gray-to-white-700 uppercase tracking-wider ${column.align === 'right' ? 'text-right' :
                    column.align === 'center' ? 'text-center' : 'text-left'
                    }`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={`bg-table divide-y divide-gray-100 p-0.5 ${tableBodyClass}`}>
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`bg-table-rows hover:bg-state-hover transition-colors ${tableRowsClass}`}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className={`py-4 px-6 text-sm text-gray-to-white-900 ${column.align === 'right' ? 'text-right' :
                      column.align === 'center' ? 'text-center' : 'text-left'
                      }`}
                  >
                    {column.render ? column.render(row, rowIndex) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && onPageChange && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          itemsPerPage={pagination.itemsPerPage}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};


export const Pagination = ({ currentPage, totalPages, totalItems, itemsPerPage, onPageChange }) => {
  const pages = [];
  const maxVisiblePages = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-muted border-t border-border">
      <div className="text-sm text-gray-to-white-600">
        Showing {startItem} to {endItem} of {totalItems} items
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`p-2 cursor-pointer rounded-lg border transition-colors ${currentPage === 1
            ? 'border-border text-gray-to-white-500 cursor-not-allowed'
            : 'border-border text-gray-to-white-700 hover:bg-state-hover'
            }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {startPage > 1 && (
          <>
            <button
              onClick={() => onPageChange(1)}
              className="px-3 py-2  cursor-pointer rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              1
            </button>
            {startPage > 2 && <span className="text-gray-400">...</span>}
          </>
        )}

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 cursor-pointer py-2 cursor-pointer rounded-lg border text-sm font-medium transition-colors ${currentPage === page
              ? 'bg-teal-600 border-border text-white'
              : 'border-border text-gray-to-white-700 hover:bg-state-hover'
              }`}
          >
            {page}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="text-gray-400">...</span>}
            <button
              onClick={() => onPageChange(totalPages)}
              className="px-3 py-2 cursor-pointer cursor-pointer rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`p-2 cursor-pointer rounded-lg border transition-colors ${currentPage === totalPages
            ? 'border-border text-gray-to-white-500 cursor-not-allowed'
            : 'border-border text-gray-to-white-700 hover:bg-state-hover'
            }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};