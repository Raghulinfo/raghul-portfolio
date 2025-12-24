'use client'

import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabaseClient'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('')
    setLoading(true)

    const { error } = await supabase.from('contacts').insert({
      name: formData.name,
      email: formData.email,
      message: formData.message,
    })

    setLoading(false)

    if (error) {
      console.error(error)
      setStatus('Something went wrong. Please try again.')
      return
    }

    setStatus('Message sent! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-primary">
            A. Raghul
          </Link>
          <Link href="/" className="hover:text-primary transition">
            ← Back to Home
          </Link>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-8 text-center">
            Interested in working together? Fill out the form below or reach me directly.
          </p>

          <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-3 rounded-lg hover:bg-secondary transition font-semibold disabled:opacity-70"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>

              {status && (
                <p className="text-center text-green-600 font-semibold">
                  {status}
                </p>
              )}
            </form>
          </div>

          <div className="text-center space-y-2">
            <p className="text-gray-700">
              <strong>Email:</strong>{' '}
              <a
                href="mailto:raghulwiz46@gmail.com"
                className="text-primary hover:underline"
              >
                raghulwiz46@gmail.com
              </a>
            </p>
            <p className="text-gray-700">
              <strong>Phone:</strong> +91-7904029722
            </p>
            <p className="text-gray-700">
              <strong>Location:</strong> Puducherry, India
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}