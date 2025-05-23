// src/components/Testimonials.jsx
const Testimonials = () => {
  const reviews = [
    {
      name: 'Alice Johnson',
      role: '',
      comment: 'Thankyou Spaceshare for helping me find my home faster than I imagined. The platform is intuitive and easy to use!',
      photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      name: 'Mark Thompson',
      role: '',
      comment: 'I love how I can see requirements clearly before applying. It saved me so much time.',
      photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      name: 'Sophia Lee',
      role: '',
      comment: 'The centralized platform listings search efficient and enjoyable. Highly recommended!',
      photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
  ];
 
  return (
    <div className="bg-base-300 text-base-content py-16 px-4">
      <h2 className="text-4xl font-bold text-center mb-12">
        What Our Users Say
      </h2>

      <div className="max-w-6xl mx-auto grid lg:gap-8 md:gap-2 gap-8 md:grid-cols-3">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-base-100 text-base-content rounded-2xl p-6 hover:shadow-lg transition"
          >
            <img
              src={review.photo}
              alt={review.name}
              className="w-20 h-20 rounded-full mx-auto border-4 border-black/20 mb-4 shadow-md"
            />
            <h3 className="text-xl font-semibold text-center">{review.name}</h3>
            <p className="text-sm text-center mb-4">{review.role}</p>
            <p className="text-center italic">“{review.comment}”</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
