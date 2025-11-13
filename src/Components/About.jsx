import React from 'react';

// AboutPage.jsx
// Professional React About Page design (Tailwind CSS based)

export default function About  () {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">আমাদের সম্পর্কে</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
         Doctors Seba একটি প্রযুক্তিনির্ভর স্বাস্থ্যসেবা প্ল্যাটফর্ম, যার লক্ষ্য হলো দেশের মানুষকে সহজ, স্মার্ট এবং ব্যবহারবান্ধব অনলাইন চিকিৎসা সেবা প্রদান করা। আমরা বিশ্বাস করি — প্রযুক্তির মাধ্যমে মানসম্মত স্বাস্থ্যসেবা প্রত্যেক মানুষের নাগালে পৌঁছে দেওয়া সম্ভব।
        </p>
      </div>

      {/* Company Story Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center mb-16">
        <div>
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=60"
            alt="Team work"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">আমাদের যাত্রা</h2>
          <p className="text-gray-600 leading-relaxed">
            ২০১৯ সালে আমরা একটি ছোট টিম হিসেবে কাজ শুরু করি, মূল উদ্দেশ্য ছিলো ডিজিটাল হেলথ সলিউশন তৈরি করে মানুষের চিকিৎসা-সংক্রান্ত সমস্যাগুলোকে সহজ করা। আজ Doctors Seba বাংলাদেশে অনলাইন চিকিৎসা, ডাক্তার বুকিং, ও স্বাস্থ্য তথ্য সেবায় একটি বিশ্বস্ত নাম হিসেবে পরিচিত।

            আমাদের দল সবসময় কাজের মান, রোগীর সন্তুষ্টি এবং তথ্যের নির্ভরযোগ্যতাকে সর্বোচ্চ অগ্রাধিকার দেয়।
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid md:grid-cols-2 gap-10 items-center mb-16">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">আমাদের লক্ষ্য ও উদ্দেশ্য</h2>
          <p className="text-gray-600 leading-relaxed">
           আমাদের লক্ষ্য হলো —

            সবার জন্য সহজলভ্য অনলাইন চিকিৎসা সেবা তৈরি করা।

            রোগী ও ডাক্তারের মধ্যে সরাসরি যোগাযোগের সুবিধা বাড়ানো।

            স্বাস্থ্য প্রযুক্তিতে উদ্ভাবনের মাধ্যমে বাংলাদেশের স্বাস্থ্যখাতকে আরও উন্নত করা।
          </p>
        </div>
        <div className="order-1 md:order-2">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=60"
            alt="Mission"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>
      </section>

      {/* Team Section */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">আমাদের টিম</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
         আমরা চাই মানুষ ঘরে বসেই সঠিক ডাক্তার ও সেবা পেতে পারে।
Doctors Seba-র প্রতিটি প্রকল্পেই আমরা এমন সমাধান তৈরি করছি যা সময়, অর্থ ও পরিশ্রম বাঁচায় এবং স্বাস্থ্যসেবাকে আধুনিক করে তোলে।
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: 'Mamunur Rashid', role: 'Chief Instructor, Computer Department' },
            { name: 'Touhid Hasan', role: 'Frontend Developer' },
            { name: 'Sadia Akter', role: 'UI/UX Designer' },
          ].map((member, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`}
                alt={member.name}
                className="w-24 h-24 mx-auto rounded-full mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
              <p className="text-gray-500 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <div className="text-center mt-20">
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">ওয়েবসাইট তৈরি করতে চান  </h3>
        <p className="text-gray-600 mb-6">আজই যোগাযোগ করুন এবং আপনার স্বপ্নের প্রজেক্ট শুরু করুন।</p>
        <a
          href="/contact"
          className="inline-block px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
        >
          যোগাযোগ করুন : 01406499770
        </a>
      </div>
    </div>
  );
}
