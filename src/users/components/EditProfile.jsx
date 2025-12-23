import React from 'react'
import { Button, Drawer, DrawerHeader, DrawerItems } from "flowbite-react";
import { useState } from "react";
import { Pencil } from 'lucide-react';

function EditProfile() {
    const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);
  return (
    <div>
    <button onClick={() => setIsOpen(true)}
                className="bg-white text-black hover:bg-gray-200 py-1.5 px-5 rounded-lg font-semibold transition-colors duration-200 text-sm"
             
              >
                Edit Profile
              </button>

      <Drawer open={isOpen} onClose={handleClose}>
        <DrawerHeader title="Edit your Profile" />
        <DrawerItems>
        <div className="flex justify-center mb-6">
              <div className="relative">
                <img 
                  src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png" 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                />
              
              </div>
               <button className="mt-2 flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium">
           <Pencil size={16} />
          Edit
 </button>
            </div>
           

 
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 text-white  border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                   Password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 text-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                
                />
              </div>
                <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Conform Password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 text-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                
                />
              </div>

              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Bookstore User
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 text-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                 
                />
              </div>
            </div>

            <div className="flex justify-between mt-8 space-x-4">
              <button className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-400 transition-colors duration-200">
                Reset
              </button>
              <button className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200">
                Update
              </button>
            </div>
        </DrawerItems>
      </Drawer>
    </div>
  )
}

export default EditProfile
