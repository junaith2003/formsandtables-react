import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from './components/Form'
import Table from './components/Table'



function App() {
  const initialFormData = {
    name: "",
    email: "",
  }
  const [formData, setFormData] = useState(initialFormData)
  const [tableData, setTableData] = useState([]);
  const [editIndex, setEditIndex] = useState(null)

  const handleFormDataChange = (key, value) => {

    setFormData({
      ...formData,
      [key]: value,
    })
  }
  const handeEdit = (index) => {
    const clickedItem = tableData[index]
    setFormData(clickedItem)
    setEditIndex(index)

  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editIndex == null) {
      setTableData([...tableData, formData])
      setFormData(initialFormData)


    } else {
      tableData[editIndex] = formData
      setFormData(initialFormData)
      setTableData(tableData)
      setEditIndex(null)
    }
  }


  const handleDelete = (index)=>{
    tableData.splice(index,1)
    setTableData([...tableData])

  }



  return (
    <>
      <div className='p-6 mx-auto max-w-2xl'>
        <Form
          formData={formData}
          handleFormDataChange={handleFormDataChange}
          handleSubmit={handleSubmit}
          editIndex={editIndex} />
      </div>
      <Table tableData={tableData} handeEdit={handeEdit} handleDelete={handleDelete}/>
    </>
  )
}

export default App
