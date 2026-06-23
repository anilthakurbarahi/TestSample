import { useState } from 'react'

interface PaginationProps {
  totalResults: number
  defaultPageSize?: number
}

export default function Pagination({ totalResults: _totalResults, defaultPageSize: _defaultPageSize = 10 }: PaginationProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const pageNumbers = [1, 2, 3]

  return (
    <div className="flex items-center justify-end rounded-lg border border-[#D1D5DB] bg-white px-4 py-3">
      <div className="flex items-center gap-1">
        {pageNumbers.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => setCurrentPage(page)}
            className={`h-8 w-8 rounded-md text-xs font-medium transition-all ${
              page === currentPage
                ? 'bg-[#C2410C] text-white border border-[#C2410C]'
                : 'border border-[#D1D5DB] bg-white text-[#6B7280] hover:bg-[#FFEDD5] hover:text-[#C2410C] hover:border-[#FDBA74]'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  )
}
