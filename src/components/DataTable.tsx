'use client'

import React from 'react'

interface Column {
  readonly key: string
  readonly label: string
  readonly render?: (value: any, row: any) => React.ReactNode
}

interface DataTableProps {
  readonly columns: Column[]
  readonly data: any[]
  readonly loading?: boolean
  readonly emptyMessage?: string
}

export default function DataTable({ columns, data, loading = false, emptyMessage = 'Aucune donnée disponible' }: DataTableProps) {
  if (loading) {
    return (
      <div className="data-table-loading">
        <div className="spinner-border" role="status">
          <span className="sr-only">Chargement...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="data-table-container bg-dark-lighter/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/50">
      <div className="overflow-x-auto">
        <table className="data-table w-full">
          <thead className="bg-dark-lighter/80">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/30">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-dark-lighter/30 transition-colors"
                >
                  {columns.map((column) => (
                    <td key={column.key} className="px-6 py-4 text-sm text-gray-300">
                      {column.render
                        ? column.render(row[column.key], row)
                        : row[column.key] || '-'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
