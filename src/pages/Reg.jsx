import React from 'react' 
import "../styles/reg.css"

const Reg = () => {
  return (
    <div className = "REG-Container">
      <h1>Registration Form</h1>
      <form action ="" className = "REG-form">
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="Date of Birth">Date of Birth:</label>
        <input type="date" id="dob" name="dob" required />

        <label htmlFor="Address">Address:</label>
        <input type="text" id="address" name="address" required />

        <label htmlFor="phone">Phone Number:</label>
        <input type="tel" id="phone" name="phone" required />

        <label htmlFor="gender">Gender:</label>
        <select id="gender" name="gender" required>

          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required />

        <label htmlFor ="confirm-password">Confirm Password:</label>
        <input type="password" id="confirm-password" name="confirm-password" required />

        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Reg
