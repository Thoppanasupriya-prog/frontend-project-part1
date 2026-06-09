import React from 'react'
import "../styles/log.css"

const Log = () => {
  return (
    <div className = "LOG-Container">
      <h1>Login Form</h1>
      <form action ="" className = "LOG-form">
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required />

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Log