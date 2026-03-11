import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section className="bg-gradient-to-r from-primary-600 via-primary-700 to-accent-600 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/20">
          <h2 className="text-4xl font-black text-white mb-4">Stay Updated! 📬</h2>
          <p className="text-white/90 text-lg mb-8">
            Subscribe to get special offers, free giveaways, and exclusive deals.
          </p>
          
          {subscribed ? (
            <div className="bg-white/20 backdrop-blur-md text-white py-4 px-6 rounded-2xl inline-flex items-center gap-3 animate-scale-in">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-bold">Thanks for subscribing! 🎉</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/50 text-gray-900 font-semibold"
              />
              <button
                type="submit"
                className="bg-white text-primary-600 px-8 py-4 rounded-2xl font-black hover:bg-accent-50 hover:text-accent-600 hover:scale-105 transition-all shadow-xl"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
