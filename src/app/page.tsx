import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to GamingSite</h1>
      <p className="mb-6">Latest gaming news, reviews, and epic adventures await you!</p>

      {/* Two Images */}
      <div className="flex justify-center gap-6">
        <img
          src="/img.jpeg"
          alt="Gaming Banner 1"
          className="rounded-lg shadow-lg w-64 h-40 object-cover"
        />
        <img
          src="/imag.jpeg"
          alt="Gaming Banner 2"
          className="rounded-lg shadow-lg w-64 h-40 object-cover"
        />
      </div>
    </div>
  );
};

export default HomePage;
