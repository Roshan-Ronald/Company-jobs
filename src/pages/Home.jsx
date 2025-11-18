import React, { useEffect, useMemo, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import FiltersBar from '../components/FiltersBar'
import CompanyCard from '../components/CompanyCard'
import Pagination from '../components/Pagination'
import fallbackData from '../data/fallback-companies.json'

export default function Home() {
  const navigate = useNavigate()
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorInfo, setErrorInfo] = useState(null)
  const [showBanner, setShowBanner] = useState(false)

  // UI state
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('') // for debounce
  const [industry, setIndustry] = useState('All')
  const [location, setLocation] = useState('All')
  const [sortBy, setSortBy] = useState('name_asc')
  const [page, setPage] = useState(1)
  const pageSize = 9

  // refs for fetch control
  const abortRef = useRef(null)
  const mountedRef = useRef(true)

  // Debounce query input (300ms)
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(query.trim()), 300)
    return () => clearTimeout(id)
  }, [query])

  // fetchCompanies with AbortController and multi-endpoint fallback
  async function fetchCompanies() {
    // abort previous
    if (abortRef.current) abortRef.current.abort()

    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setErrorInfo(null)
    setShowBanner(false)

    const endpoints = ['/api/companies', 'http://localhost:4000/companies']

    for (const url of endpoints) {
      try {
        const res = await fetch(url, { signal: controller.signal, cache: 'no-store' })
        if (!res.ok) {
          // Non-2xx: record but try next endpoint
          const text = await res.text().catch(() => '')
          setErrorInfo({
            url,
            status: res.status,
            message: `${res.status} ${res.statusText}${text ? ` — ${text.slice(0, 150)}` : ''}`,
          })
          continue
        }
        const data = await res.json()
        if (!mountedRef.current) return
        const list = Array.isArray(data) ? data : data.companies || []
        setCompanies(list)
        setLoading(false)
        setErrorInfo(null)
        setShowBanner(false)
        abortRef.current = null
        return
      } catch (err) {
        // Abort => don't treat as error
        if (err.name === 'AbortError') return
        setErrorInfo({ url, status: null, message: err?.message || String(err) })
      }
    }

    // If all endpoints fail, use the fallback data
    if (mountedRef.current) {
      setCompanies(fallbackData.companies || [])
      setLoading(false)
      setShowBanner(true)
      abortRef.current = null
    }
  }

  useEffect(() => {
    mountedRef.current = true
    fetchCompanies()
    return () => {
      mountedRef.current = false
      if (abortRef.current) abortRef.current.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // run once on mount

  // Derived lists
  const industries = useMemo(() => {
    const items = Array.from(new Set(companies.map(c => c.industry).filter(Boolean)))
    return ['All', ...items]
  }, [companies])

  const locations = useMemo(() => {
    const items = Array.from(new Set(companies.map(c => c.location).filter(Boolean)))
    return ['All', ...items]
  }, [companies])

  // Filtering, sorting (based on debouncedQuery)
  const filtered = useMemo(() => {
    let arr = companies.slice()

    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase()
      arr = arr.filter(c =>
        (c.name || '').toLowerCase().includes(q) ||
        ((c.description || '')).toLowerCase().includes(q)
      )
    }

    if (industry && industry !== 'All') {
      arr = arr.filter(c => c.industry === industry)
    }

    if (location && location !== 'All') {
      arr = arr.filter(c => c.location === location)
    }

    switch (sortBy) {
      case 'name_asc':
        arr.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
        break
      case 'name_desc':
        arr.sort((a, b) => (b.name || '').localeCompare(a.name || ''))
        break
      case 'employees_asc':
        arr.sort((a, b) => (a.employees || 0) - (b.employees || 0))
        break
      case 'employees_desc':
        arr.sort((a, b) => (b.employees || 0) - (a.employees || 0))
        break
      default:
        break
    }

    return arr
  }, [companies, debouncedQuery, industry, location, sortBy])

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))

  // keep page within bounds whenever filtered changes
  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [page, totalPages])

  // reset page when filters/search/sort change
  useEffect(() => {
    setPage(1)
  }, [debouncedQuery, industry, location, sortBy])

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page, pageSize])

  // helper for showing range safely
  const showingFrom = filtered.length === 0 ? 0 : (page - 1) * pageSize + 1
  const showingTo = showingFrom === 0 ? 0 : showingFrom + pageItems.length - 1

  return (
    <div className="fade-in">
      {showBanner && (
        <div className="slide-down-enter bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 rounded mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <strong className="block">Failed to load data from API — showing fallback data.</strong>
              {errorInfo && (
                <div className="text-xs text-amber-800 mt-1">
                  Endpoint: {errorInfo.url} {errorInfo.status ? `• ${errorInfo.status}` : ''} — {errorInfo.message}
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={fetchCompanies}
                className="px-3 py-1 bg-amber-200 rounded text-sm shadow-sm hover:bg-amber-300"
              >
                Retry
              </button>
              <button
                onClick={() => setShowBanner(false)}
                className="px-3 py-1 bg-amber-100 rounded text-sm shadow-sm hover:bg-amber-150"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      <FiltersBar
        query={query} setQuery={setQuery}
        industry={industry} setIndustry={setIndustry}
        industryOptions={industries}
        location={location} setLocation={setLocation}
        locationOptions={locations}
        sortBy={sortBy} setSortBy={setSortBy}
      />

      {loading ? (
        // simple skeleton grid (9 items)
        <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: pageSize }).map((_, i) => (
            <div key={i} className="animate-pulse p-4 bg-white rounded shadow">
              <div className="h-40 bg-slate-100 rounded mb-3" />
              <div className="h-4 bg-slate-100 rounded w-3/4 mb-2" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.length === 0 ? (
              <div className="col-span-full text-center py-12 text-slate-600">No results</div>
            ) : (
              pageItems.map(c => (
                <div key={c.id} className="card-raise">
                  <CompanyCard company={c} onViewDetails={() => navigate(`/companies/${c.id}`)} />
                </div>
              ))
            )}
          </div>

          <div className="mt-6">
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
            <div className="mt-2 text-sm text-slate-500">
              Showing {showingFrom}–{showingTo} of {filtered.length}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
