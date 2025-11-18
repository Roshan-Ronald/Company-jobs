import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function validate() {
    if (!email.trim()) return 'Please enter your email'
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Please enter a valid email'
    if (!password) return 'Please enter your password'
    if (password.length < 6) return 'Password must be at least 6 characters'
    return ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const v = validate()
    if (v) return setError(v)
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        <div className="hidden lg:flex flex-col gap-6 p-10 rounded-2xl bg-white shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-indigo-600 grid place-items-center text-white text-xl font-bold">C</div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800">Welcome to Companies Directory</h2>
              <p className="text-sm text-slate-500">Sign in to explore companies and details.</p>
            </div>
          </div>

          <svg viewBox="0 0 560 360" className="w-full h-56 rounded-xl" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#eef2ff" />
                <stop offset="1" stopColor="#fce7f3" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#g)" rx="14" />
            <g transform="translate(40,40)" fill="#7c3aed" opacity="0.14">
              <circle cx="60" cy="60" r="48" />
              <circle cx="180" cy="40" r="36" />
              <rect x="260" y="10" width="120" height="80" rx="12" />
              <circle cx="420" cy="80" r="56" />
            </g>
          </svg>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="text-xs text-slate-500">Fast Access</div>
              <div className="font-medium text-slate-800">Browse Companies</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="text-xs text-slate-500">Secure Login</div>
              <div className="font-medium text-slate-800">Protected Access</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Login</h1>
          <p className="text-sm text-slate-500 mb-6">Sign in to continue</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="text-sm text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded">{error}</div>}

            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-200 outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">Password</label>
                <button type="button" onClick={() => setShowPass(!showPass)} className="text-sm text-indigo-600">
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-indigo-200 outline-none"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
                Remember me
              </label>
              <button type="button" className="text-sm text-indigo-600">Forgot password?</button>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700"
              disabled={loading}
            >
              {loading ? 'Signing in…' : 'Login'}
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}
