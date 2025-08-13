import React, { useState } from 'react'
import { Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import google from '../assets/images/google.png' 
import fb from '../assets/images/fb.png' 
import x from '../assets/images/x.png' 
import linkedIn from '../assets/images/linkedin.png'
import personImage from '../assets/images/personImage.png'


type Errors = { email?: string; password?: string }

const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).{8,}$/;


export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const navigate = useNavigate()

  function validate() {
    const e: Errors = {}
    if(!email) e.email = 'Email is required'
    else if(!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) e.email='Invalid email'
    if(!password) e.password='Password is required'
    else if(!passwordRegex.test(password)) e.password='Password must be min 8 chars and include 1 uppercase, 1 number and 1 symbol'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if(validate()){
      navigate('/home')
    }
  }

  const handleSocialIconClick = (socialMediaType : string) => {
    console.log('Social media Login link clicked for '+ socialMediaType);
  }

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 container">
      <div className="w-100 d-flex flex-column gap-3" style={{maxWidth: '280px'}}>
        <h3 className="signin-title text-center text-md-start">Sign In</h3>
        <span className='fs-6 mb-2 subtitle-text text-center text-md-start'>New User? <a href='/'> Create an account</a></span>
        <Form onSubmit={onSubmit} noValidate>
          <Form.Group className="mb-3" controlId="email">
            <Form.Control 
              type="email" 
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              placeholder="Username or email"
              isInvalid={!!errors.email}
              className="custom-placeholder form-input solid-border rounded-0" />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3" controlId="password">
            <Form.Control 
              type="password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              placeholder="Password"
              isInvalid={!!errors.password}
              className="custom-placeholder form-input solid-border rounded-0" />
            <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
          </Form.Group>
          <div className='mb-3 d-flex align-items-center gap-3' style={{height: '32px'}}>
            <input type='checkbox' name="keepsigned" className='checkbox-input rounded-0'/> 
            <span className='checkbox-text'>Keep me signed in</span>
          </div>
          <button type="submit" className="submit-button w-100 rounded-0">Sign In</button>
        </Form>
        <div className="d-flex align-items-center my-3">
          <hr className="flex-grow-1 m-0"/>
          <span className="px-3 bottom-text">Or Sign In With</span>
          <hr className="flex-grow-1 m-0"/>
        </div>
        <div className='d-flex social-icons-login'>
          <img src={google} onClick={() => handleSocialIconClick('google')} />
          <img src={fb} onClick={() => handleSocialIconClick('fb')} />
          <img src={linkedIn} onClick={() => handleSocialIconClick('linkedIn')} />
          <img src={x} onClick={() => handleSocialIconClick('x')} />
        </div>
      </div>
      <div className='d-none d-md-block person-image'>
        <img src={personImage} />
      </div>
    </div>
  )
}