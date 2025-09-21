import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About GamingSite</h1>
      <p className="mb-4">
        GamingSite is your ultimate hub for the latest games, reviews, and gaming guides.
        Whether you are a casual gamer or a pro, we’ve got something for you!
      </p>

      {/* Small Image */}
      <img
        src="/image.jpeg"
        alt="About Gaming"
        className="mx-auto rounded-lg shadow-md w-40 h-40 object-cover"
      />
    </div>
  );
};

export default AboutPage;
