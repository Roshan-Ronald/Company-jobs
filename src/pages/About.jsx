import React from "react"

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            About Companies Directory
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            A clean, searchable directory of companies — discover organisations, view profiles, and find opportunities.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2 md:gap-8">
          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-2">Our mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We make it fast and easy to discover businesses and organisations across industries and locations. Our goal is to provide
              accurate company profiles, searchable listings and helpful filters so job seekers, partners and researchers can find what
              they need without friction.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-2">What we provide</h2>
            <ul className="text-sm text-slate-600 list-disc ml-5 leading-relaxed space-y-1">
              <li>Curated company profiles with descriptions, location and size.</li>
              <li>Powerful filters — search by industry, location, and name.</li>
              <li>Responsive UI with fast client-side filtering and pagination.</li>
              <li>Direct links to company details and contact pages.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-2">How it works</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Data is loaded from our API (with a local fallback if the API is unavailable). Use the search bar and filters to narrow results,
              click any company to see full details, and paginate through listings. The app is built with React and Tailwind for a fast, accessible experience.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-2">Who it's for</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Job seekers, recruiters, business analysts, students, and anyone who needs a tidy, searchable list of companies and basic company data.
            </p>
          </div>
        </section>

        <section className="mt-8 border-t pt-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-3">Get involved</h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Want to suggest a company, report incorrect data, or contribute improvements? Reach out — we welcome corrections and community input.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-3">
            <a
              href="/contact"
              className="inline-block px-5 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 text-center"
            >
              Contact us
            </a>
            <a
              href="/"
              className="inline-block px-5 py-2 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 text-center"
            >
              Browse companies
            </a>
          </div>
        </section>

        <footer className="mt-8 text-sm text-slate-500">
          © {new Date().getFullYear()} Companies Directory — Built for clarity and speed.
        </footer>
      </div>
    </div>
  )
}
