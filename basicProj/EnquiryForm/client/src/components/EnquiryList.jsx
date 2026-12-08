import React,{useEffect,useState} from 'react'
import axios from 'axios';


const EnquiryList = () => {
  const[enquiryList,setEnquiryList]=useState([])
  
  // useEffect(()=>{
  //   // let getEnqiryList=async()=>{
  //   //   axios.get("http://localhost:8020/api/web/get").then((res)=>{
  //   //     return res.data;
  //   //   }).then((finalData)=>{
  //   //     if(finalData.status){
  //   //       setEnquiryList(finalData.enquiryList)
  //   //     }
  //   //   })
  //   // }
  //   axios.get("http://localhost:8000/web/api/get").then((res)=>{
  //     if(res.data.status){
  //       setEnquiryList(res.data.enquiryList);
  //     }
  //   });
  // },[]);

  useEffect(()=>{
  axios.get("http://localhost:8000/web/api/get")
    .then((res)=>{
      if(res.data.status){
        setEnquiryList(res.data.enquiryList);
      } else {
        console.log("Backend returned false status");
      }
    })
    .catch(err => {
      console.error("GET error:", err);
    });
}, []);

  
  return (
    
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Sr.N..
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Email
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Phone
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Message
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Action1
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Action2
                  </th>
                </tr>
              </thead>

              <tbody>
                {enquiryList.map((enquiry,index)=>(
                  <tr key={enquiry._id} className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {index+1}.
                  </th>
                  <td className="px-6 py-4">
                    {enquiry.name}
                  </td>
                  <td className="px-6 py-4">
                    {enquiry.email}
                  </td>
                  <td className="px-6 py-4">
                    {enquiry.phone}
                  </td>
                  <td className="px-6 py-4">
                    {enquiry.message}
                  </td>
                  <td className="px-6 py-4">
                    <a href="#" className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</a>
                  </td>
                  <td className="px-6 py-4">
                    <a href="#" className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Delete</a>
                  </td>
                </tr>
                ))}
                
              </tbody>
            </table>
          </div>
    
  )
}

export default EnquiryList
