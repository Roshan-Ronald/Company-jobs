import React from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function FiltersBar({
  query, setQuery,
  industry, setIndustry, industryOptions = [],
  location, setLocation, locationOptions = [],
  sortBy, setSortBy
}) {
  return (
    <div className="w-full p-4">
      <div className="bg-gradient-to-br from-white to-slate-100 shadow-md rounded-xl p-4 md:p-5 flex flex-col gap-4">

        {/* Search Input */}
        <div className="flex-1">
          <label htmlFor="search" className="sr-only">Search</label>
          <div className="relative group">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors duration-200" />
            </span>

            <input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search companies..."
              className="w-full pl-11 pr-3 py-2 rounded-lg border border-slate-200 bg-gradient-to-r from-white to-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition duration-200 shadow-sm"
            />
          </div>
        </div>

        {/* Select Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

          {/* Industry */}
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="appearance-none px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition duration-200"
          >
            <option value="">All industries</option>
            {industryOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          {/* Location */}
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="appearance-none px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-200 transition duration-200"
          >
            <option value="">All locations</option>
            {locationOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-rose-200 transition duration-200"
          >
            <option value="name_asc">Name (A → Z)</option>
            <option value="name_desc">Name (Z → A)</option>
            <option value="employees_desc">Employees (High → Low)</option>
            <option value="employees_asc">Employees (Low → High)</option>
          </select>

        </div>

      </div>
    </div>
  )
}
