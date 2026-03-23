import React from 'react';
import './Myform.css';

export function Myform ()
  {

    const [user, Setuser] = React.useState({login: "",pass:"", email:"", phone:""})

    const [validlog,Setstyle] = React.useState("nonvalid")
    const [validpass,Setstylepass] = React.useState("nonvalid")
    const [validemail,Setstyleemail] = React.useState("nonvalid")
    const [validphone,Setstylephone] = React.useState("nonvalid")
    function handlesubmit()
    {
      alert(user.login + " " + user.pass + " " + user.email + " " + user.phone);
    }

    function onChangeLogin(event)
    {
      Setuser({login:event.target.value,pass:user.pass,email:user.email, phone:user.phone})
      if(user.login.length>=3)
      {
        Setstyle("valid")
      }
      else
      {
        Setstyle("nonvalid")
      }
    }

    function onChangePassword(event)
    {
      Setuser({login:user.login, pass:event.target.value, email:user.email, phone:user.phone})
      if(user.pass.length>=3)
      {
        Setstylepass("valid")
      }
      else
      {
        Setstylepass("nonvalid")
      }

      Setuser({login:user.login, pass:event.target.value, email:user.email, phone:user.phone})
    }


    function onChangeEmail(event)
    {
      Setuser({login:user.login, pass:user.pass, email:event.target.value, phone:user.phone})
      if(user.email.length>=3)
      {
        Setstyleemail("valid")
      }
      else
      {
        Setstyleemail("nonvalid")
      }

      Setuser({login:user.login, pass:user.pass, email:event.target.value, phone:user.phone})
    }

    function onChangePhone(event)
    {
      Setuser({login:user.login, pass:user.pass, email:user.email, phone:event.target.value})
      if(user.phone.length>=3)
      {
        Setstylephone("valid")
      }
      else
      {
        Setstylephone("nonvalid")
      }

      Setuser({login:user.login, pass:user.pass, email:user.email, phone:event.target.value})
    }

    
  
  return <div className="Myform">
    <form onSubmit={handlesubmit}>
    <div>
    <span>Login</span>
    <input type="text" className={validlog} onChange={onChangeLogin}></input>
    </div>

    <div>
    <span>Password</span>
    <input type="text" className={validpass} onChange={onChangePassword}></input>
  </div>

      <div>
    <span>Email</span>
    <input type="text" className={validemail} onChange={onChangeEmail}></input>
  </div>

        <div>
    <span>Phone</span>
    <input type="text" className={validphone} onChange={onChangePhone}></input>
  </div>

  <input type="submit" value="Ok"></input>
  </form>
  </div>
  }

export default Myform;
