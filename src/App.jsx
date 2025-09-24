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

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  }

  let formContents;
  if (!isSubmitted) {
    formContents = (
      <>
        <h1>Resume</h1>

        <h2>General Information</h2>
        <Label
          labelValue="Name: "
          value={formData.name}
          onChange={handleChange('name')}
          name="name"
        />
        <Label
          labelValue="Email: "
          value={formData.email}
          onChange={handleChange('email')}
          name="email"
        />
        <Label
          labelValue="Phone Number: "
          value={formData.phone}
          onChange={handleChange('phone')}
          name="phone"
        />

        <h2>Education</h2>
        <Label
          labelValue="School: "
          value={formData.school}
          onChange={handleChange('school')}
          name="school"
        />
        <Label
          labelValue="Major: "
          value={formData.major}
          onChange={handleChange('major')}
          name="major"
        />
        <Label
          labelValue="Graduation date: "
          value={formData.graduation}
          onChange={handleChange('graduation')}
          name="graduation"
        />

        <h2>Experience</h2>
        <Label
          labelValue="Company: "
          value={formData.company}
          onChange={handleChange('company')}
          name="company"
        />
        <Label
          labelValue="Position: "
          value={formData.position}
          onChange={handleChange('position')}
          name="position"
        />
        <Label
          labelValue="Start date: "
          value={formData.startDate}
          onChange={handleChange('startDate')}
          name="startDate"
        />
        <Label
          labelValue="End date: "
          value={formData.endDate}
          onChange={handleChange('endDate')}
          name="endDate"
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
        <h3>Graduation date: {formData.graduation}</h3>

        <h2>Experience</h2>
        <h3>Company: {formData.company}</h3>
        <h3>Position: {formData.position}</h3>
        <h3>Start date: {formData.startDate}</h3>
        <h3>End date: {formData.endDate}</h3>
      </>
    )
  }

  return (
    <>
      {formContents}
      <Button
        text={isSubmitted ? "Back" : "Submit"}
        onSubmit={() => setIsSubmitted(!isSubmitted)}
      />
    </>
  )
}

export default App
