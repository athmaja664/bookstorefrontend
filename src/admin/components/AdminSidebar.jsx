import { Link } from 'react-router-dom';
import { FaHome, FaBookOpen, FaBriefcase, FaCog } from "react-icons/fa";

function AdminSidebar() {
  return (
    <div className="bg-blue-100 min-h-screen w-64 p-6 flex flex-col items-center shadow-md">
      <div className="flex flex-col items-center mb-8">
        <img
          src="https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
          alt="Profile"
          className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl mb-3"
        />
        <div className="text-lg font-semibold text-gray-800">Ann</div>
      </div>

      <ul className="space-y-5 w-full">
        <li>
          <Link to="/admin-home" className="flex items-center space-x-3 hover:bg-blue-200 px-3 py-2 rounded cursor-pointer">
            <FaHome className="text-gray-700" />
            <span className="text-gray-800 font-medium">Home</span>
          </Link>
        </li>

        <li>
          <Link to="/admin-books" className="flex items-center space-x-3 hover:bg-blue-200 px-3 py-2 rounded cursor-pointer">
            <FaBookOpen className="text-gray-700" />
            <span className="text-gray-800 font-medium">All Books</span>
          </Link>
        </li>

        <li>
          <Link to="/admin-career" className="flex items-center space-x-3 hover:bg-blue-200 px-3 py-2 rounded cursor-pointer">
            <FaBriefcase className="text-gray-700" />
            <span className="text-gray-800 font-medium">Careers</span>
          </Link>
        </li>

        <li>
          <Link to="/admin-settings" className="flex items-center space-x-3 hover:bg-blue-200 px-3 py-2 rounded cursor-pointer">
            <FaCog className="text-gray-700" />
            <span className="text-gray-800 font-medium">Settings</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default AdminSidebar;