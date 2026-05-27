import './Styles.css'
import { useState } from 'react'
import Home from './Home'

function Adddoctor() {
  const [name,setName] = useState('')
  const [age,setAge] = useState('')
  const [gender,setGender] = useState('')
  const [specialization,setSpecialization] = useState('')
  const [salary,setSalary] = useState('')

  const [newdoctor,setNewdoctor]=useState(null)
  function handleform(e){
    e.preventDefault()
    const formdata = {
      name,age,gender,specialization,salary
    }
    setNewdoctor(formdata)
    console.log(formdata)
    setName('')
    setAge('')
    setGender('')
    setSalary('')
    setSpecialization('')
  }
  return (
    <div>
        <h1>Add new doctor </h1>
        <div className='doctorform'>
          <form onSubmit={handleform}>
            <input type="text"  className='textfield' placeholder="Enter doctor name"  value={name} onChange={e=>setName(e.target.value)}/>
            <input type="text"  className='textfield' placeholder="Enter age"  value={age} onChange={e=>setAge(e.target.value)}/>
            <select className='textfield' placeholder = "select gender" value= {gender} onChange={e=>setGender(e.target.value)}>
              <option value="male" >male</option>
              <option value="female">female</option>
              <option value="">others</option>
            </select>
            <input
            type="text"
            placeholder="Enter Specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Enter Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            required
          />
            <button>Add Doctor</button>
          </form>
        </div>
        <Home newdoctor={newdoctor}/>
    </div>
  )
}

export default Adddoctor