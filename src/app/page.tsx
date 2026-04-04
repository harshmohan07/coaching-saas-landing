'use client'

import { useState } from 'react'

const features = [
  {
    icon: '💬',
    title: 'WhatsApp-Native Communication',
    description:
      'Stop chasing parents across 12 WhatsApp groups. Send class schedules, fee reminders, attendance alerts, and progress reports directly through WhatsApp — where parents already are — with full automation and audit trail.',
    points: [
      'Automated alerts: attendance, fees, test results, schedules',
      'Batch-wise broadcast templates',
      'Two-way messaging with smart auto-responses',
      'No app install required for parents',
    ],
  },
  {
    icon: '⚙️',
    title: 'Operations Dashboard',
    description:
      'Replace your spreadsheets with a purpose-built dashboard for coaching institutes. Manage everything from one place — built for the way Indian coaching centers actually work.',
    points: [
      'Student enrollment and batch management',
      'Flexible multi-batch enrollment per student',
      'UPI-native fee collection with installment plans',
      'Inquiry and lead tracking for new admissions',
    ],
  },
  {
    icon: '🧠',
    title: 'AI Assessment Engine',
    description:
      'Upload your existing question papers or DPPs — our OCR digitizes them into your private question bank. Compose JEE/NEET-pattern papers in minutes. Score OMR sheets with a photo.',
    points: [
      'OCR ingestion from PDFs and photos of printed papers',
      'Org question bank with AI auto-tagging (topic, chapter, difficulty)',
      'Exam-pattern templates: JEE Mains/Advanced, NEET, state boards',
      'OMR sheet scanning — score answer sheets with just a photo, no hardware needed',
    ],
  },
  {
    icon: '📊',
    title: 'Student Analytics',
    description:
      'Know which students are at risk before they drop out. Track performance across every test, identify concept-level weaknesses, and share progress reports with parents automatically.',
    points: [
      'Per-student test performance tracking and trends',
      'Topic-wise and concept-wise weakness analysis',
      'Early warning system for at-risk students',
      'Auto-generated parent progress reports via WhatsApp',
    ],
  },
]

const problems = [
  { icon: '📱', text: 'Managing 12 WhatsApp groups for parent communication' },
  { icon: '📊', text: 'Fee tracking in Excel with no automated reminders' },
  { icon: '📋', text: 'Paper registers for attendance, no dropout alerts' },
  { icon: '✏️', text: 'Manually creating question papers from scratch every time' },
  { icon: '📝', text: 'Checking 300 OMR sheets by hand after every test' },
  { icon: '❓', text: 'No idea which students are struggling until it\'s too late' },
]

export default function Home() {
  const [form, setForm] = useState({ name: '', email: '', institute_name: '', city: '', role: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()

    if (res.ok) {
      setStatus('success')
    } else {
      setStatus('error')
      setErrorMsg(data.error || 'Something went wrong.')
    }
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">

      {/* ── NAV ── */}
      <nav className="border-b border-gray-100 px-6 py-4 flex justify-between items-center max-w-6xl mx-auto">
        <span className="font-bold text-xl text-indigo-700">CoachOS</span>
        <a href="#signup" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          Get Early Access
        </a>
      </nav>

      {/* ── HERO ── */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          Built for India's Rs 60,000+ Cr coaching industry
        </div>
        <h1 className="text-5xl font-bold leading-tight mb-6 text-gray-900">
          The operating system for<br />
          <span className="text-indigo-600">coaching institutes</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          WhatsApp-first communication, AI-powered assessments, and smart analytics — all in one platform.
          Built for the way Indian coaching centers actually work.
        </p>
        <a
          href="#signup"
          className="inline-block bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
        >
          Join the waitlist — it's free
        </a>
        <p className="text-sm text-gray-400 mt-4">No credit card. No commitment. Just early access.</p>
      </section>

      {/* ── PROBLEM ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-3">Sound familiar?</h2>
          <p className="text-center text-gray-500 mb-10">Most coaching centers are still running on this stack.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((p, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 flex gap-3 items-start">
                <span className="text-2xl">{p.icon}</span>
                <p className="text-gray-700 text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-3">Everything your institute needs</h2>
        <p className="text-center text-gray-500 mb-14">Four modules, one platform, zero spreadsheets.</p>
        <div className="space-y-16">
          {features.map((f, i) => (
            <div key={i} className={`flex flex-col md:flex-row gap-10 items-start ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1 bg-indigo-50 rounded-2xl p-10 text-center">
                <span className="text-6xl">{f.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-500 mb-5 leading-relaxed">{f.description}</p>
                <ul className="space-y-2">
                  {f.points.map((pt, j) => (
                    <li key={j} className="flex gap-2 text-sm text-gray-700">
                      <span className="text-indigo-500 mt-0.5 shrink-0">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING TEASER ── */}
      <section className="bg-indigo-600 py-14 text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-3">Starts free. Scales with you.</h2>
        <p className="text-indigo-100 max-w-xl mx-auto mb-6">
          From individual tutors to multi-city chains. Free plan for up to 50 students.
          Paid plans from <strong>Rs 999/month</strong> — a fraction of what competitors charge.
        </p>
        <a href="#signup" className="inline-block bg-white text-indigo-700 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition">
          Get early access pricing →
        </a>
      </section>

      {/* ── SIGNUP ── */}
      <section id="signup" className="py-20 max-w-xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-2">Join the waitlist</h2>
        <p className="text-center text-gray-500 mb-10">
          We're onboarding early institutes first. Sign up to get early access and shape what we build.
        </p>

        {status === 'success' ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">You're on the list!</h3>
            <p className="text-green-700 text-sm">We'll reach out soon with early access details. Thank you for your interest.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50 border border-gray-200 rounded-2xl p-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your name *</label>
              <input
                required
                type="text"
                placeholder="Rahul Sharma"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address *</label>
              <input
                required
                type="email"
                placeholder="rahul@institute.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Institute name</label>
              <input
                type="text"
                placeholder="Sharma Classes"
                value={form.institute_name}
                onChange={e => setForm({ ...form, institute_name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  placeholder="Kota"
                  value={form.city}
                  onChange={e => setForm({ ...form, city: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your role</label>
                <select
                  value={form.role}
                  onChange={e => setForm({ ...form, role: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
                >
                  <option value="">Select...</option>
                  <option value="owner">Institute Owner</option>
                  <option value="teacher">Teacher / Faculty</option>
                  <option value="admin">Admin / Manager</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {status === 'error' && (
              <p className="text-red-600 text-sm">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-60"
            >
              {status === 'loading' ? 'Submitting...' : 'Request early access →'}
            </button>
            <p className="text-xs text-gray-400 text-center">No spam, ever. We'll only reach out about early access.</p>
          </form>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} CoachOS. Built for India's coaching institutes.
      </footer>
    </main>
  )
}