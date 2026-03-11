import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Fashion Blogger",
      image: "https://i.pravatar.cc/150?img=1",
      text: "Amazing quality products! Fast shipping and excellent customer service. Highly recommended!",
      rating: 5
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Tech Enthusiast",
      image: "https://i.pravatar.cc/150?img=13",
      text: "Best online shopping experience ever. The product quality exceeded my expectations!",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "Fitness Coach",
      image: "https://i.pravatar.cc/150?img=5",
      text: "Love the variety and prices. ShopHub is now my go-to store for everything!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4 text-primary-600">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-lg">Don't just take our word for it</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-primary-100">
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full border-4 border-primary-200"
                />
                <div className="ml-4">
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
