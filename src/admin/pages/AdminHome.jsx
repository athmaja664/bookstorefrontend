import React from 'react'
import AdminSidebar from '../components/AdminSidebar'
import AdminHeader from '../components/AdminHeader'
import Header from '../../users/components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { FaBook, FaUsers, FaUserTie } from 'react-icons/fa'

function AdminHome() {
  return (
    <>
      <Header />
      <AdminHeader />
      <div className="flex">
        {/* Sidebar */}
        <div className="w-1/5 ">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="w-4/5 p-8 bg-gray-50 min-h-screen">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">

            {/* Total Number of Books */}
            <div className="bg-blue-800 text-white p-6 rounded-xl shadow-md flex items-center justify-between hover:scale-105 transition-transform duration-300">
              <div>
                <h4 className="text-lg font-semibold">Total Number of Books</h4>
                <p className="text-2xl font-bold mt-2">100+</p>
              </div>
              <div className="text-4xl">
                <FaBook />
              </div>
            </div>

            {/* Total Number of Users */}
            <div className="bg-green-800 text-white p-6 rounded-xl shadow-md flex items-center justify-between hover:scale-105 transition-transform duration-300">
              <div>
                <h4 className="text-lg font-semibold">Total Number of Users</h4>
                <p className="text-2xl font-bold mt-2">100+</p>
              </div>
              <div className="text-4xl">
                <FaUsers />
              </div>
            </div>

            {/* Total Number of Employees */}
            <div className="bg-yellow-500 text-white p-6 rounded-xl shadow-md flex items-center justify-between hover:scale-105 transition-transform duration-300">
              <div>
                <h4 className="text-lg font-semibold">Total Number of Employees</h4>
                <p className="text-2xl font-bold mt-2">100+</p>
              </div>
              <div className="text-4xl">
                <FaUserTie />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookStoreFooter />
    </>
  )
}

export default AdminHome