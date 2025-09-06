import React, {useState} from "react";

function Form(){
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [msg, setMsg] = useState("")

  const formSubmit = (e) => {
    e.preventDefault();

    if (name && email){
      setMsg(`hello ${name}, we will contact you at ${email}`)
      setName("")
      setEmail("")
    }
    else {
      setMsg("please fill in all fields")
    }
  }
  return (
    <div>
      <h2>|Contact Form|</h2>
      <form onSubmit={formSubmit}>
        <input type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder="Enter Name"/>
        <br />
        <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder="Enter Email"/>
        <br />
        <button type="submit">Submit</button>
      </form>   
      {<p>{msg}</p>}
    </div>
  )
}
export default Form;


