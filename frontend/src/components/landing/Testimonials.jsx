import React from 'react';

const reviews = [
  { 
    name: 'Dr. Sarah K.', 
    rank: 'NEET PG Rank: 1,205', 
    text: 'The AI predictor tool was incredibly accurate. It removed all my anxiety and helped me secure MD Medicine in my preferred state.', 
    img: 'https://i.pravatar.cc/150?img=5' 
  },
  { 
    name: 'Dr. Rahul M.', 
    rank: 'NEET MDS Rank: 450', 
    text: 'Excellent counselling support. The fee and bond matrix saved me a lot of confusion during the critical choice filling rounds.', 
    img: 'https://i.pravatar.cc/150?img=11' 
  },
  { 
    name: 'Dr. Priya V.', 
    rank: 'NEET PG Rank: 3,420', 
    text: 'Their state-wise cut-off analysis is the best I have seen. Highly recommend to all aspirants looking for accurate data.', 
    img: 'https://i.pravatar.cc/150?img=9' 
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          NEET PG Aspirants Share <span className="text-brand-orange">Their Experience</span>
        </h2>
        <p className="text-gray-500 mt-4 text-lg">Hear from doctors who successfully secured their dream seats using our platform.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review, i) => (
          <div key={i} className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-6">
              <img src={review.img} alt={review.name} className="w-14 h-14 rounded-full object-cover ring-2 ring-brand-green/20" />
              <div>
                <h4 className="font-bold text-gray-800 text-lg">{review.name}</h4>
                <p className="text-sm font-semibold text-brand-green">{review.rank}</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed italic">"{review.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}