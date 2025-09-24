import { useState } from 'react'
import Label from './components/Label'
import Button from './components/Button'

import './App.css'

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    school: '',
    major: '',
    graduation: '',
    company: '',
    position: '',
    startDate: '',
    endDate: ''
  });

  let formContents;
  if (!isSubmitted) {
    formContents = (
      <>
        <h1>Resume</h1>

        <h2>General Information</h2>
        <Label
          labelValue="Name: "
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
        />
        <Label
          labelValue="Email: "
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
        />
        <Label
          labelValue="Phone Number: "
          value={formData.phone}
          onChange={e => setFormData({ ...formData, phone: e.target.value })}
        />

        <h2>Education</h2>
        <Label
          labelValue="School: "
          value={formData.school}
          onChange={e => setFormData({ ...formData, school: e.target.value })}
        />
        <Label
          labelValue="Major: "
          value={formData.major}
          onChange={e => setFormData({ ...formData, major: e.target.value })}
        />
        <Label
          labelValue="Graduation date: "
          value={formData.graduation}
          onChange={e => setFormData({ ...formData, graduation: e.target.value })}
        />

        <h2>Experience</h2>
        <Label
          labelValue="Company: "
          value={formData.company}
          onChange={e => setFormData({ ...formData, company: e.target.value })}
        />
        <Label
          labelValue="Position: "
          value={formData.position}
          onChange={e => setFormData({ ...formData, position: e.target.value })}
        />
        <Label
          labelValue="Start date: "
          value={formData.startDate}
          onChange={e => setFormData({ ...formData, startDate: e.target.value })}
        />
        <Label
          labelValue="End date: "
          value={formData.endDate}
          onChange={e => setFormData({ ...formData, endDate: e.target.value })}
        />
      </>
    )
  } else {
    formContents = (
      <>
        <h1>Resume</h1>

        <h2>General Information</h2>
        <h3>Name: {formData.name}</h3>
        <h3>Email: {formData.email}</h3>
        <h3>Phone Number: {formData.phone}</h3>

        <h2>Education</h2>
        <h3>School: {formData.school}</h3>
        <h3>Major: {formData.major}</h3>
        <h3>Graduation Date: {formData.graduation}</h3>

        <h2>Experience</h2>
        <h3>Company: {formData.company}</h3>
        <h3>Position: {formData.position}</h3>
        <h3>Start Date: {formData.startDate}</h3>
        <h3>End Date: {formData.endDate}</h3>
      </>
    )
  }


  return (
    <>
      {formContents}
      {isSubmitted ? (
        <Button text="Back" onSubmit={() => setIsSubmitted(false)} />
      ) : (
        <Button text="Submit" onSubmit={() => setIsSubmitted(true)} />
      )}
    </>
  )
}

export default App
