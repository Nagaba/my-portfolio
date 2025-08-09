import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

type Tab = 'about' | 'contact';

export default function Tabs() {
  const [activeTab, setActiveTab] = useState<Tab>('about');

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Validation errors
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  // Success or error message
  const [success, setSuccess] = useState('');

  const validate = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('');
    if (validate()) {
      emailjs
        .send(
          'service_ccsbmqb', // replace with your EmailJS service ID
          'template_mt85q9q', // replace with your EmailJS template ID
          {
    title: "Contact Request", // matches {{title}}
    name: name,              // matches {{name}}
    email: email,             // matches {{email}}
  },
        'ym--6pqSDorqtLmzO' // replace with your EmailJS user ID (public key)
        )
        .then(() => {
          setSuccess('Thank you for your message! I will get back to you soon.');
          setName('');
          setEmail('');
          setMessage('');
          setErrors({});
        })
        .catch((err: unknown) =>{
          setSuccess('Oops! Something went wrong. Please try again later.');
          console.error('EmailJS error:', err);
        });
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-4">
      {/* Tab buttons */}
      <div className="flex space-x-4 border-b border-gray-300">
        <button
          className={`py-2 px-4 font-semibold border-b-2 ${
            activeTab === 'about' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600'
          }`}
          onClick={() => setActiveTab('about')}
        >
          About Me
        </button>
        <button
          className={`py-2 px-4 font-semibold border-b-2 ${
            activeTab === 'contact' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600'
          }`}
          onClick={() => setActiveTab('contact')}
        >
          Contact
        </button>
      </div>

      {/* Tab content */}
      <div className="mt-6">
        {activeTab === 'about' && (
          <div>
            <h3 className="text-2xl font-bold mb-4">Hi! I’m</h3>
            <h2 className="text-2xl font-bold mb-4">Phionah Nagaba, Software Engineer & Social Entrepreneur</h2>
            <p className="text-gray-700">
               
I specialize in creating eco-friendly, sustainable solutions by turning banana waste into products like organic fertilizer, natural soap, and banana flour.

Passionate about empowering rural youth and women, I combine technology and social innovation to build green skills and entrepreneurship opportunities that drive economic growth and environmental sustainability.

I’m committed to bridging the gap between education and community impact—transforming ideas into practical solutions that create jobs, restore dignity, and promote a greener future.
            </p>
          </div>
        )}

        {activeTab === 'contact' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Contact Me</h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-4 max-w-md">
              <div>
                <label htmlFor="name" className="block mb-1 font-medium">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 ${
                    errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  required
                />
                {errors.name && <p className="text-red-500 mt-1 text-sm">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block mb-1 font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 ${
                    errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  required
                />
                {errors.email && <p className="text-red-500 mt-1 text-sm">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block mb-1 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 ${
                    errors.message ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
                  }`}
                  rows={4}
                  required
                />
                {errors.message && <p className="text-red-500 mt-1 text-sm">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-blue-700 transition"
              >
                Send Message
              </button>

              {success && (
                <p className={`mt-3 ${success.startsWith('Thank') ? 'text-green-600' : 'text-red-600'}`}>
                  {success}
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

