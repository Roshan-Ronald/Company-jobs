import React from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'

export default function CompanyCard({ company, onViewDetails, onClose }) {
  return (
    <div className="relative rounded-lg shadow-sm p-4 hover:shadow-md transition
                    bg-gradient-to-br from-white to-slate-50 border border-slate-200
                    h-[200px] flex flex-col">

      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-2 top-2 p-1 rounded-full hover:bg-slate-100"
        >
          <XMarkIcon className="w-5 h-5 text-slate-500" />
        </button>
      )}

      <div className="flex-1 flex items-start justify-between gap-3 overflow-hidden">
        <div className="overflow-hidden">
          <h3 className="text-lg font-semibold">{company.name}</h3>
          <div className="text-sm text-slate-500">
            {company.industry} • {company.location}
          </div>
          <div className="mt-2 text-sm text-slate-600 line-clamp-3">
            {company.description}
          </div>
        </div>

        <div className="text-sm text-slate-500 whitespace-nowrap">
          {company.employees} employees
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={onViewDetails}
          className="w-full px-3 py-1 rounded bg-indigo-400 text-white text-sm hover:opacity-95 hover:bg-indigo-500 transition"
        >
         Job Details
        </button>
      </div>
    </div>
  )
}
