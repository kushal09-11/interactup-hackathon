import React from 'react';

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  className?: string;
}

export function Table<T>({
  columns,
  rows,
  emptyText = 'No records found.',
}: {
  columns: TableColumn<T>[];
  rows: T[];
  emptyText?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] ${col.className || ''}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-[var(--bg-subtle)]/50 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className={`px-4 py-3.5 text-sm text-[var(--text-secondary)] ${col.className || ''}`}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
