import React from 'react'

const Form = ({formData, handleFormDataChange, handleSubmit, editIndex}) => {
  // console.log("props",props)
  return (
    <>
    <h1 className='text-2xl font-bold mb-4'>Data Entry and Records

</h1>
    <form className="border rounded-lg p-4" onSubmit={handleSubmit}>
        <input type="text" placeholder='Name' className='w-full p-2 border rounded-lg mb-2' onChange={(e) =>{
          const {value} = e.target 
          handleFormDataChange("name", value);
          }} required 
          value={formData.name}/>
        <input type="email" placeholder='Email' className='w-full p-2 border rounded-lg mb-2' onChange={(e) =>{
          const {value} = e.target
          handleFormDataChange("email", value);
          }} required
          value={formData.email}/>
        <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded'>{editIndex==null ?"Add" : "Edit"}</button>
    </form>
    </>
  )
  
}

export default Form