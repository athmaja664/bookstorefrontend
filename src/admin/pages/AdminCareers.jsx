import React, { useState,useEffect } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import BookStoreFooter from "../../components/BookStoreFooter";
import Header from "../../users/components/Header";
import { Button, Checkbox, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { FileInput } from "flowbite-react";
import { AddJobAPI } from "../../services/allAPI.JS";
import { deleteAdminJobAPI } from "../../services/allAPI.JS";
import { GetAdminJobAPI } from "../../services/allAPI.JS";


function AdminCareers() {
  const [activeTab, setActiveTab] = useState("jobpost");
  const [openModal, setOpenModal] = useState(false);
  const [email, setEmail] = useState("");
    const[token,setToken]=useState()
    const [allJobs, setAllJobs] = useState([]);

  

  const [jobDetails, setJobDetails] = useState(
    {
      jobtitle: "",
      location: "",
      jobtype: "",
      salary: "",
      qualification: "",
      experience: "",
      description: ""
    }
  )
      const { jobtitle, location, jobtype, salary, qualification, experience, description } = jobDetails;

 const handleAddJob=async()=>
 {
  if (
     jobtitle === "" ||
     location === "" ||
     jobtype === "" ||
     salary === "" ||
     qualification === "" ||
     experience === "" ||
     description === "" 
     
   ) {
     alert("Please fill the form");
   } 

   else {
     try {
       const updatedToken = token.replace(/"/g, "");
       const reqHeader = {
         Authorization: `Bearer ${updatedToken}`
       };
 
       const reqBody = {
      jobtitle,
      location,
      jobtype,
      salary,
      qualification,
      experience,
      description
    };

      //  const reqBody = new FormData();
 
      //  for (let key in bookDetails) {
      //    if (key !== "uploadImage") {
      //      reqBody.append(key, bookDetails[key]);
      //    } else {
      //      bookDetails.uploadImage.forEach(item => {
      //        reqBody.append("uploadImage", item);
      //      });
      //    }
      //  }
 
       const response = await AddJobAPI(reqBody,reqHeader)
       console.log(response);
 
       // SUCCESS CHECK
       if (response.status === 200 || response.status === 201) {
         alert("Job Added Successfully ");
         setJobDetails({
    jobtitle: "",
    location: "",
    jobtype: "",
    salary: "",
    qualification: "",
    experience: "",
    description: ""
  });

  getAllJobs();  // refresh UI
  setOpenModal(false);
        //  handleReset();
       } else {
         alert("Something went wrong! Please try again.");
       }
 
     } catch (error) {
       console.log(error);
       alert("Error adding job. Please check your input or try again later.");
     }
   }
 };

 
const getAllJobs = async () => {
  try {
    const updatedToken = token?.replace(/"/g, "");
    const reqHeader = {
      Authorization: `Bearer ${updatedToken}`,
    };

    const response = await GetAdminJobAPI(reqHeader);
    if (response.status === 200) {
      setAllJobs(response.data);
    }

  } catch (error) {
    console.log(error);
  }
};





const handleDeleteJob = async (jobId) => {
  console.log("delete id"+jobId);
  
  if (!window.confirm("Are you sure you want to delete this job?")) return;

  try {
    const updatedToken = token?.replace(/"/g, "");
    const reqHeader = { 
      Authorization: `Bearer ${updatedToken}` 
    };

    const response = await deleteAdminJobAPI(jobId, reqHeader);

    if (response.status === 200) {
      alert("Job deleted successfully!");
      getAllJobs(); // refresh the job list
    } else {
      alert("Failed to delete job");
    }
  } catch (error) {
    console.log(error);
    alert("Error deleting job");
  }
};
 

  function onCloseModal() {
    setOpenModal(false);
    setEmail("");
  }


//   useEffect(()=>{
//   setToken(sessionStorage.getItem("token"))
// },[])
useEffect(() => {
  setToken(sessionStorage.getItem("token"));
}, []);

useEffect(() => {
  if (token) {
    getAllJobs();
  }
}, [token]);

  return (
    <div>
      <Header />
      <AdminHeader />

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="w-1/5  p-4">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="w-4/5 p-6">
          <h2 className="text-center text-2xl font-semibold mb-6">Careers</h2>

          {/* Tabs */}
          <div className="flex justify-center mb-6 space-x-3">
            <button
              className={`px-4 py-2 border rounded ${activeTab === "jobpost"
                  ? "bg-blue-700 text-white"
                  : "bg-white text-blue-700 border-blue-700"
                }`}
              onClick={() => setActiveTab("jobpost")}
            >
              Job Post
            </button>
            <button
              className={`px-4 py-2 border rounded ${activeTab === "viewapplicant"
                  ? "bg-blue-700 text-white"
                  : "bg-white text-blue-700 border-blue-700"
                }`}
              onClick={() => setActiveTab("viewapplicant")}
            >
              View Applicant
            </button>
          </div>

          {/* Job Post Section */}
          {activeTab === "jobpost" && (
            <div>
              <div className="flex justify-end mb-4">
                <button onClick={() => setOpenModal(true)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  Add Job +
                </button>
              </div>

             {allJobs.length > 0 ? (
  allJobs.map((job, index) => (
    <div key={job._id} className="border p-4 rounded mb-4 shadow">

      <h3 className="text-lg font-bold">{job.jobtitle}</h3>
      <p>📍 {job.location}</p>
      <p>Job Type: {job.jobtype}</p>
      <p>Salary: ₹{job.salary}</p>
      <p>Qualification: {job.qualification}</p>
      <p>Experience: {job.experience} years</p>
      <p className="text-gray-700">{job.description}</p>

      <button onClick={() => handleDeleteJob(job._id)} className="bg-red-600 text-white px-4 py-1 mt-2 rounded hover:bg-red-700">
        Delete
      </button>

    </div>
  ))
) : (
  <p>No jobs posted yet.</p>
)}


              
            </div>
          )}

          {/* View Applicant Section */}
          {activeTab === "viewapplicant" && (
            <div className="overflow-x-auto">
              <table className="w-full border text-center shadow">
                <thead>
                  <tr className="bg-blue-700 text-white">
                    <th className="p-2 border">Sl</th>
                    <th className="p-2 border">Job Title</th>
                    <th className="p-2 border">Name</th>
                    <th className="p-2 border">Qualification</th>
                    <th className="p-2 border">Email</th>
                    <th className="p-2 border">Phone</th>
                    <th className="p-2 border">Cover Letter</th>
                    <th className="p-2 border">Resume</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">1</td>
                    <td className="border p-2">Frontend Developer</td>
                    <td className="border p-2">Ken</td>
                    <td className="border p-2">BTech CS</td>
                    <td className="border p-2">ken@gmail.com</td>
                    <td className="border p-2">9874561230</td>
                    <td className="border p-2">
                      Middleware for handling multipart/form-data.
                    </td>
                    <td className="border p-2">
                      <a href="#" className="text-blue-700 underline">
                        Resume
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="border p-2">2</td>
                    <td className="border p-2">Store Manager</td>
                    <td className="border p-2">Ken</td>
                    <td className="border p-2">BCA</td>
                    <td className="border p-2">ken@gmail.com</td>
                    <td className="border p-2">9874561230</td>
                    <td className="border p-2">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </td>
                    <td className="border p-2">
                      <a href="#" className="text-blue-700 underline">
                        Resume
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Modal className='rounded-2xl shadow' show={openModal} size="2xl" onClose={onCloseModal} popup>
        <ModalHeader className='text-center ps-30' style={{ backgroundColor: "#1f2438ff" }}>Application Form</ModalHeader>
        <ModalBody style={{ backgroundColor: "white" }}>
          <div className="space-y-6 pt-5">

            <div >
              <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">

                </div><input
                    type="text"
                    placeholder="Job Title"
                    className="w-full p-2 mt-5  border rounded"
                    onChange={e => setJobDetails({ ...jobDetails, jobtitle: e.target.value })}
                  /></div>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">

                </div> <input
                onChange={e => setJobDetails({ ...jobDetails, location: e.target.value })}
                    type="text"
                    placeholder="Location"
                    className="w-full p-2 mt-5 ms-2 border rounded"
                  /></div>
              </div>

              <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">

                </div> <input
                onChange={e => setJobDetails({ ...jobDetails, jobtype: e.target.value })}
                    type="text"
                    placeholder="Job Type"
                    className="w-full p-2 mt-5 border rounded"
                  /></div>
                <div className='w-1/2'><div className="mb-2  text-black dark:text-black">

                </div> <input
                onChange={e => setJobDetails({ ...jobDetails, salary: e.target.value })}
                    type="number"
                    placeholder="Salary"
                    className="w-full p-2 mt-5 ms-2 border rounded"
                  />



                </div>
              </div>
              <div className='flex'>
                <div className='w-1/2'><div className="mb-2 block text-black dark:text-black">

                </div> <input
                    type="text"
                    placeholder="Qualification"
                    className="w-full p-2 mt-5 border rounded"
                    onChange={e => setJobDetails({ ...jobDetails, qualification: e.target.value })}
                  /></div>
                <div className='w-1/2'><div className="mb-2  text-black dark:text-black">

                </div> <input
                onChange={e => setJobDetails({ ...jobDetails, experience: e.target.value })}
                    type="number"
                    placeholder="Experience"
                    className="w-full p-2 mt-5 ms-2 border rounded"
                  />



                </div>
              </div>


              <textarea
              onChange={e => setJobDetails({ ...jobDetails, description: e.target.value })}
                placeholder="Description"
                className="w-full p-2 mt-5 border rounded"
              />

            </div>


            <div className="w-full flex">
              <div className='w-1/2 ms-100 ' ><Button>Reset</Button></div>
              <div className='w-1/2 '><Button  onClick={handleAddJob} style={{ backgroundColor: "#1f5a31ff" }}>Add</Button></div>

            </div>

          </div>
        </ModalBody>
      </Modal>


      <BookStoreFooter />
    </div>
  );
}

export default AdminCareers;