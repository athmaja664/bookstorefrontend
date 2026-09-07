import React from 'react'
import { Button } from 'flowbite-react'
import { Link } from 'react-router-dom'

function PagenotFound() {
  return (
    <div className="min-h-screen bg-[#eee5c9] flex flex-col">
      
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="text-center">

          {/* 404 */}
          <h1 className="text-8xl md:text-9xl font-bold text-[#1f2438]">
            404
          </h1>

          <h2 className="text-3xl md:text-4xl font-bold text-[#1f2438] mt-4">
            Page Not Found
          </h2>

          <p className="text-gray-700 mt-4 max-w-md mx-auto">
            Oops! The page you are looking for doesn't exist or may have been
            moved.
          </p>

          {/* Button */}
          <div className="mt-8">
            <Link to="/">
              <Button
                style={{ backgroundColor: "#1f2438" }}
                className="rounded-full px-8 py-3 text-white hover:opacity-90 mx-40"
              >
                Back to Home
              </Button>
            </Link>
          </div>

        </div>
      </div>

      

    </div>
  )
}

export default PagenotFound

