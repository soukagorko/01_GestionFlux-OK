import React from "react";
import { Pagination as BSPagination, Form } from "react-bootstrap";

const Pagination = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 50, 100],
}) => {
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

  return (
    <div className="pagination-container">
      <div className="page-size-selector">
        <span>Afficher</span>
        <Form.Select
          size="sm"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          style={{ width: "80px" }}
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </Form.Select>
        <span>lignes sur {totalItems}</span>
      </div>

      <BSPagination className="mb-0">
        <BSPagination.First
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
        />
        <BSPagination.Prev
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        />
        
        {startPage > 1 && (
          <>
            <BSPagination.Item onClick={() => onPageChange(1)}>1</BSPagination.Item>
            {startPage > 2 && <BSPagination.Ellipsis disabled />}
          </>
        )}
        
        {pages.map((page) => (
          <BSPagination.Item
            key={page}
            active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </BSPagination.Item>
        ))}
        
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <BSPagination.Ellipsis disabled />}
            <BSPagination.Item onClick={() => onPageChange(totalPages)}>
              {totalPages}
            </BSPagination.Item>
          </>
        )}
        
        <BSPagination.Next
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        />
        <BSPagination.Last
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
        />
      </BSPagination>
    </div>
  );
};

export default Pagination;
