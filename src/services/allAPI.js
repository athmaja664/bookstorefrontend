import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

//function to call api endpoints
//1 register user

export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}

///2 login user
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

///3 google login user
export const GoogleloginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}
//4 add book   //only through header we can passs the token so reqheader
export const AddBookAPI=async(reqBody,reqHeader)=>{
    return await commonAPI ('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

//get home book
export const HomeBookAPI=async()=>{
    return await commonAPI('GET',`${serverURL}/api/homeBooks`,{},{})// to get token thatswhy reqheader not used
}

//get all book

// export const AllBookAPI=async(reqHeader)=>{
//     return await commonAPI('GET',`${serverURL}/api/all`,{},reqHeader)
// }

export const AllBookAPI=async(SearchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/all?search=${SearchKey}`,{},reqHeader)
}

export const getBookAPI=async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBooks/${id}`,{},reqHeader)
}

//get all book-admin side

export const AllBookAdminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/allbookadmin`,{},reqHeader)
}

//get all users - admin side
export const AllUserAdminAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/allbookuser`,{},reqHeader)
}
//add job-admin side
export const AddJobAPI=async(reqBody,reqHeader)=>{
    return await commonAPI ('POST',`${serverURL}/api/addjob`,reqBody,reqHeader)
}

//get job-user side
export const AllUserJobAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getjobs`,{},reqHeader)
}
//getjob-admin side
export const GetAdminJobAPI=async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getadminjobs`,{},reqHeader)
}
// DELETE ALL JOBS-ADMIN SIDE
export const deleteAdminJobAPI=async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deleteJob/${id}`,{},reqHeader)
}
//update
export const UpdateAdminJobAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateAdmin/`,reqBody,reqHeader)
}
//payment
export const makePaymentAPI=async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makePayment/`,reqBody,reqHeader)
}