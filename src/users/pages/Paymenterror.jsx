import React from 'react'

function Paymenterror() {
  return (
   
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Left Side Text */}
        <div className="text-center md:text-left">
          <h1 className="text-6xl font-semibold text-blue-800" >
            Oh No!
          </h1>

          <p className="mt-4 text-2xl text-blue-700" >
            Your payment was Failed
          </p>

          <p className="mt-4 text-blue-500 italic">
            We apologize for the inconvenience caused and appreciate your visit to our website
          </p>

          <button className="mt-8 px-8 py-3 bg-blue-900 text-white rounded-full shadow-lg hover:scale-105 transition">
            Explore More
          </button>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-gif.flaticon.com/11175/11175744.gif"
            alt="Payment Failed"
            className="w-80 md:w-96"
          />
        </div>

      </div>
    </div>
  );
}

/*
Notes:
- Uses TailwindCSS for styling.
- Replace the image URL if you want to use your own illustration.
- Add the "Great Vibes" font in index.html for handwriting style if needed:
  <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
*/

export default Paymenterror
