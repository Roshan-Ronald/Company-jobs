import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import About from './pages/About'
import CompanyDetails from './pages/CompanyDetails'


function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-white shadow-md">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16">

            <NavLink
              to="/"
              end
              className="flex items-center gap-3 no-underline"
              onClick={() => setOpen(false)}
            >
              <span className="text-2xl md:text-2xl lg:text-2xl text-slate-700 font-bold tracking-wide">
                Companies Directory
              </span>


            </NavLink>

            <div className="hidden md:flex items-center gap-3">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-indigo-600 font-semibold' : 'text-slate-700 hover:text-indigo-600'}`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-indigo-600 font-semibold' : 'text-slate-700 hover:text-indigo-600'}`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-indigo-600 font-semibold' : 'text-slate-700 hover:text-indigo-600'}`
                }
              >
                About
              </NavLink>
            </div>

            <div className="md:hidden flex items-center">
              <button
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
              >
                {open ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </nav>

          <div className={`md:hidden ${open ? 'block' : 'hidden'} pb-4`}>
            <div className="flex flex-col gap-2">
              <NavLink
                to="/"
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-indigo-600 font-semibold' : 'text-slate-700 hover:text-indigo-600'}`
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/login"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-indigo-600 font-semibold' : 'text-slate-700 hover:text-indigo-600'}`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/about"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-indigo-600 font-semibold' : 'text-slate-700 hover:text-indigo-600'}`
                }
              >
                About
              </NavLink>
            </div>
          </div>

        </div>
      </div>
    </header>
  )
}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}

function App() {
  const location = useLocation()
  const isCompanyDetails = /^\/companies\/[^/]+$/.test(location.pathname)
  const showHeader = location.pathname === '/' || isCompanyDetails

  return (
    <div className="min-h-screen bg-slate-50">
      {showHeader && <Header />}

      <main className="max-w-7xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/companies" element={<Home />} />
          <Route path="/companies/:id" element={<CompanyDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <footer className="text-center py-6 text-sm text-slate-500">
        © {new Date().getFullYear()} Companies Directory
      </footer>
    </div>
  )
}
