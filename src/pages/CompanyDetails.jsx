import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import fallbackData from '../data/fallback-companies.json'

export default function CompanyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [company, setCompany] = useState(null)
  const [expandedJobIndexes, setExpandedJobIndexes] = useState({})

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/companies/${id}`)
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setCompany(data)
      } catch (err) {
        const found = (fallbackData.companies || []).find(c => String(c.id) === String(id))
        setCompany(found || null)
      }
    }
    load()
  }, [id])

  function toggleJob(idx) {
    setExpandedJobIndexes(prev => ({ ...prev, [idx]: !prev[idx] }))
  }

  if (!company) return <div className="p-8">Company not found</div>

  return (
    <div className="max-w-4xl mx-auto p-6">
      <button onClick={() => navigate(-1)} className="mb-4 px-3 py-1 rounded bg-slate-100 hover:bg-slate-200">Back</button>

      <h1 className="text-2xl font-semibold">{company.name}</h1>
      <div className="text-sm text-slate-500">{company.industry} • {company.location} • {company.employees} employees</div>

      <div className="mt-6">
        <h2 className="text-lg font-medium">About</h2>
        <p className="mt-2 text-slate-700">{company.description}</p>
      </div>

      {company.job_postings?.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-medium">Openings</h2>
          <div className="space-y-4 mt-3">
            {company.job_postings.map((job, idx) => (
              <div key={idx} className="p-4 border rounded-lg bg-slate-50">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold">{job.role}</div>
                    <div className="text-sm text-slate-500">{job.type} • {job.location} • {job.experience}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm text-slate-700">{job.salary_range_in_INR}</div>
                    <button onClick={() => toggleJob(idx)} className="text-sm px-2 py-1 rounded bg-slate-100 hover:bg-slate-200">
                      {expandedJobIndexes[idx] ? 'Hide' : 'Show'}
                    </button>
                    {job.apply_link && (
                      <a href={job.apply_link} target="_blank" rel="noreferrer" className="inline-block px-3 py-1 rounded bg-indigo-600 text-white text-sm">
                        Apply
                      </a>
                    )}
                  </div>
                </div>

                {expandedJobIndexes[idx] && (
                  <div className="mt-3">
                    {job.responsibilities && (
                      <div className="mb-3">
                        <div className="text-sm font-medium text-slate-700">Responsibilities</div>
                        <ul className="list-disc ml-5 mt-1 text-sm text-slate-600">
                          {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                        </ul>
                      </div>
                    )}

                    {job.qualifications && (
                      <div>
                        <div className="text-sm font-medium text-slate-700">Qualifications</div>
                        <ul className="list-disc ml-5 mt-1 text-sm text-slate-600">
                          {job.qualifications.map((q, i) => <li key={i}>{q}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
