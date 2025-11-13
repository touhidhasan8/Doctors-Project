import React, { useState } from 'react';

// ProfessionalContactPage.jsx
// Tailwind CSS required in project (recommended)
// Usage: import ProfessionalContactPage from './ProfessionalContactPage'
// and include <ProfessionalContactPage /> in your app.

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ loading: false, success: null, text: '' });

  const phoneNumber = '01406499770'; // provided phone number

  function validate(values) {
    const e = {};
    if (!values.name.trim()) e.name = 'নাম দিন';
    if (!values.email.trim()) e.email = 'ইমেইল দিন';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'সঠিক ইমেইল দিন';
    if (!values.phone.trim()) e.phone = 'ফোন নম্বর দিন';
    else if (!/^\+?[0-9]{7,15}$/.test(values.phone.replace(/\s+/g, ''))) e.phone = 'সঠিক ফোন নম্বর দিন';
    if (!values.subject.trim()) e.subject = 'বিষয় লিখুন';
    if (!values.message.trim()) e.message = 'বার্তা লিখুন';
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: undefined }));
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length) return;

    // Mock sending flow (replace with real API call)
    setStatus({ loading: true, success: null, text: 'পাঠানো হচ্ছে...' });
    setTimeout(() => {
      setStatus({ loading: false, success: true, text: 'বার্তা সফলভাবে পাঠানো হয়েছে। ধন্যবাদ!' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 1200);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact info & map */}
          <aside className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-2">যোগাযোগ করুন</h2>
            <p className="text-gray-600 mb-6">আপনি যেকোনো প্রশ্ন বা প্রস্তাবনা চাইলে নিচের ফর্ম পূরণ করুন অথবা সরাসরি ফোন/ইমেইল করুন।</p>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-9 13V5" />
                </svg>
                <div>
                  <div className="text-sm text-gray-500">ইমেইল</div>
                  <div className="font-medium">info@example.com</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m6 4v6m4 0h-4" />
                </svg>
                <div>
                  <div className="text-sm text-gray-500">মোবাইল</div>
                  <div className="font-medium">{phoneNumber}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5V9H2v11h5m10 0V5a2 2 0 00-2-2H9a2 2 0 00-2 2v15" />
                </svg>
                <div>
                  <div className="text-sm text-gray-500">ঠিকানা</div>
                  <div className="font-medium">Sirajganj, Bangladesh</div>
                </div>
              </div>
            </div>

            <div className="rounded overflow-hidden shadow-sm h-60">
              {/* Map iframe placeholder - replace src with your Google Maps embed link */}
              <iframe
                title="location-map"
                className="w-full h-full border-0"
                loading="lazy"
                srcDoc={`<style>body,html{height:100%;margin:0}</style><div style="height:100%;display:flex;align-items:center;justify-content:center;background:#f3f4f6;color:#374151;font-family:Arial,Helvetica,sans-serif">Map preview — replace iframe src with Google Maps embed</div>`}
                aria-hidden="false"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <a href={`tel:${phoneNumber}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition">Call Now</a>
              <a href={`mailto:info@example.com`} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition">Email</a>
            </div>
          </aside>

          {/* Right: Contact form */}
          <section className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-4">আমাদেরকে মেসেজ করুন</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="name">আপনার নাম</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                    placeholder="পূর্ণ নাম"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <p id="name-error" className="text-red-600 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="email">ইমেইল</label>
                  <input
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                    placeholder="you@example.com"
                    inputMode="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="text-red-600 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="phone">ফোন</label>
                  <input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className={`block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${errors.phone ? 'border-red-400' : 'border-gray-200'}`}
                    placeholder="01XXXXXXXXX"
                    inputMode="tel"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && <p id="phone-error" className="text-red-600 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="subject">বিষয়</label>
                  <input
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${errors.subject ? 'border-red-400' : 'border-gray-200'}`}
                    placeholder="কেন যোগাযোগ করছেন"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && <p id="subject-error" className="text-red-600 text-sm mt-1">{errors.subject}</p>}
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium mb-1" htmlFor="message">বার্তা</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  className={`block w-full rounded-lg border p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${errors.message ? 'border-red-400' : 'border-gray-200'}`}
                  placeholder="আপনি কি জানতে চান বা পাঠাতে চান তা লিখুন..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <p id="message-error" className="text-red-600 text-sm mt-1">{errors.message}</p>}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={status.loading}
                  className="inline-flex items-center px-5 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition disabled:opacity-60"
                >
                  {status.loading ? 'পাঠানো হচ্ছে...' : 'পাঠানোর জন্য চাপুন'}
                </button>

                <div className="text-sm text-gray-500">অথবা কল করুন: <a className="font-medium text-indigo-600" href={`tel:${phoneNumber}`}>{phoneNumber}</a></div>
              </div>

              {status.success && (
                <div className="mt-4 rounded-md bg-green-50 p-3 text-green-800">{status.text}</div>
              )}
              {status.success === false && (
                <div className="mt-4 rounded-md bg-red-50 p-3 text-red-700">যোগাযোগে ত্রুটি হয়েছে। পরে আবার চেষ্টা করুন।</div>
              )}
            </form>

            <hr className="my-6" />

            <div className="text-sm text-gray-600">
              <strong>স্বল্প নীতিমালা:</strong> আমরা আপনার তথ্য কেবল যোগাযোগের উদ্দেশ্যে ব্যবহার করবো।
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
