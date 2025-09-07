import React from 'react'
import './Signup.css'
import styled from 'styled-components';

function Signup() {
  return (
    <>
    <div className="">
  <StyledWrapper>
    <form className="form max-w-2xl mx-auto">
      <p className="title text-2xl font-semibold">Register</p>
      <p className="message text-gray-600 mb-6">Signup now and get full access to our app.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex flex-col">
          <input required placeholder=" " type="text" className="input border rounded p-2" />
          <span className="mt-1 text-sm text-gray-600">First name</span>
        </label>

        <label className="flex flex-col">
          <input required placeholder=" " type="text" className="input border rounded p-2" />
          <span className="mt-1 text-sm text-gray-600">Last name</span>
        </label>

        <label className="flex flex-col md:col-span-2">
          <input required placeholder=" " type="email" className="input border rounded p-2" />
          <span className="mt-1 text-sm text-gray-600">Email</span>
        </label>

        <label className="flex flex-col">
          <input required placeholder=" " type="password" className="input border rounded p-2" />
          <span className="mt-1 text-sm text-gray-600">Password</span>
        </label>

        <label className="flex flex-col">
          <input required placeholder=" " type="password" className="input border rounded p-2" />
          <span className="mt-1 text-sm text-gray-600">Confirm password</span>
        </label>
      </div>

      <button className="submit w-full bg-blue-600 text-white py-2 rounded mt-6">Submit</button>
      <p className="signin text-sm text-gray-600 mt-4">
        Already have an account? <a href="#" className="text-blue-600 hover:underline">Sign in</a>
      </p>
    </form>
  </StyledWrapper>
</div>

    </>
  )
}

const StyledWrapper = styled.div`
  .form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 350px;
    background-color: #fff;
    padding: 20px;
    border-radius: 20px;
    position: relative;
  }

  .title {
    font-size: 28px;
    color: royalblue;
    font-weight: 600;
    letter-spacing: -1px;
    position: relative;
    display: flex;
    align-items: center;
    padding-left: 30px;
  }

  .title::before,.title::after {
    position: absolute;
    content: "";
    height: 16px;
    width: 16px;
    border-radius: 50%;
    left: 0px;
    background-color: royalblue;
  }

  .title::before {
    width: 18px;
    height: 18px;
    background-color: royalblue;
  }

  .title::after {
    width: 18px;
    height: 18px;
    animation: pulse 1s linear infinite;
  }

  .message, .signin {
    color: rgba(88, 87, 87, 0.822);
    font-size: 14px;
  }

  .signin {
    text-align: center;
  }

  .signin a {
    color: royalblue;
  }

  .signin a:hover {
    text-decoration: underline royalblue;
  }

  .flex {
    display: flex;
    width: 100%;
    gap: 6px;
  }

  .form label {
    position: relative;
  }

  .form label .input {
    width: 100%;
    padding: 10px 10px 20px 10px;
    outline: 0;
    border: 1px solid rgba(105, 105, 105, 0.397);
    border-radius: 10px;
  }

  .form label .input + span {
    position: absolute;
    left: 10px;
    top: 15px;
    color: grey;
    font-size: 0.9em;
    cursor: text;
    transition: 0.3s ease;
  }

  .form label .input:placeholder-shown + span {
    top: 15px;
    font-size: 0.9em;
  }

  .form label .input:focus + span,.form label .input:valid + span {
    top: 30px;
    font-size: 0.7em;
    font-weight: 600;
  }

  .form label .input:valid + span {
    color: green;
  }

  .submit {
    border: none;
    outline: none;
    background-color: royalblue;
    padding: 10px;
    border-radius: 10px;
    color: #fff;
    font-size: 16px;
    transform: .3s ease;
  }

  .submit:hover {
    background-color: rgb(56, 90, 194);
  }

  @keyframes pulse {
    from {
      transform: scale(0.9);
      opacity: 1;
    }

    to {
      transform: scale(1.8);
      opacity: 0;
    }
  }`;


export default Signup
