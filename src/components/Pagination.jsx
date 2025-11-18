import React from 'react'

export default function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => setPage(p => Math.max(1, p - 1))}
        disabled={page === 1}
        className="px-3 py-1 rounded border disabled:opacity-50"
      >
        Prev
      </button>

      <div className="px-3 py-1 border rounded">
        Page {page} of {totalPages}
      </div>

      <button
        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className="px-3 py-1 rounded border disabled:opacity-50"
      >
        Next
      </button>
    </div>
  )
}
