import React from "react";
import { Table, Form, Button, Spinner } from "react-bootstrap";

// const DataTable = ({
//   columns,
//   data,
//   loading,
//   selectedIds,
//   onSelectAll,
//   onSelectRow,
//   onEdit,
//   onDelete,
//   showActions = true,
//   showCheckbox = true,
// })

const DataTable = ({
  columns,
  data,
  loading,
  selectedIds,
  onSelectAll,
  onSelectRow,
  showCheckbox,
  showActions,
  onEdit,
  onDelete,
  disableEdit,
  disableDelete
}) => {
  const allSelected = data.length > 0 && selectedIds.length === data.length;

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Chargement...</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <i className="bi bi-inbox fs-1"></i>
        <p className="mt-2">Aucune donnée disponible</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <Table striped bordered hover>
        <thead className="table-dark">
          <tr>
            {showCheckbox && (
              <th style={{ width: "40px" }}>
                <Form.Check
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => onSelectAll(e.target.checked)}
                />
              </th>
            )}
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {showActions && <th style={{ width: "120px" }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {showCheckbox && (
                <td>
                  <Form.Check
                     type="checkbox"
                      checked={selectedIds.includes(row.id)}
                      disabled={!isFluxEditable(row.createdAt)}
                      onChange={() => onSelectRow(row.id)}
                  />
                </td>
              )}
              {columns.map((col) => (
                <td key={col.key} className={col.className}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
              {showActions && (
                <td>
                  <Button
                    size="sm"
                    variant="warning"
                    onClick={() => onEdit(row)}
                    disabled={disableEdit && disableEdit(row)}
                  >
                    <i className="bi bi-pencil"></i>
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => onDelete(row)}
                    disabled={disableDelete && disableDelete(row)}
                  >
                    <i className="bi bi-trash"></i>
                  </Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default DataTable;
