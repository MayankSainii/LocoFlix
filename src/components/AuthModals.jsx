import React from 'react';

export default function AuthModals() {
  return (
    <>
<dialog id={"loginModal"} className={"modal-dialog"}>
    <div className={"modal-box"}>
      <button className={"close-modal"} onClick={() => window.closeLogin()}>
        <i className={"fa-solid fa-xmark"}></i>
      </button>
      <div className={"modal-logo"}>
        {" LOCO"}
        <span>
          {"FLIX"}
        </span>
      </div>
      <h2>
        {" Welcome Back "}
      </h2>
      <p className={"modal-description"}>
        {" Sign in to continue watching. "}
      </p>
      <form id={"loginForm"} onSubmit={(event) => window.loginUser(event)}>
        <div className={"input-group"}>
          <label htmlFor={"loginEmail"}>
            {" Email "}
          </label>
          <div className={"input-wrapper"}>
            <i className={"fa-solid fa-envelope"}></i>
            <input type={"email"} id={"loginEmail"} placeholder={"Enter your email"} required />
          </div>
        </div>
        <div className={"input-group"}>
          <label htmlFor={"loginPassword"}>
            {" Password "}
          </label>
          <div className={"input-wrapper"}>
            <i className={"fa-solid fa-lock"}></i>
            <input type={"password"} id={"loginPassword"} placeholder={"Enter your password"} required />
          </div>
        </div>
        <div className={"captcha-area"}>
          <label>
            {" CAPTCHA "}
          </label>
          <div className={"captcha-row"}>
            <div id={"captchaText"} className={"captcha-text"}></div>
            <button type={"button"} onClick={() => window.generateCaptcha()}>
              <i className={"fa-solid fa-rotate"}></i>
            </button>
          </div>
          <input type={"text"} id={"captchaInput"} placeholder={"Enter CAPTCHA"} required />
        </div>
        <button type={"button"} className={"forgot-password"} onClick={() => window.forgotPassword()}>
          {" Forgot Password? "}
        </button>
        <button type={"submit"} className={"modal-submit"}>
          {" Sign In "}
        </button>
      </form>
      <p className={"switch-account"}>
        {" Don't have an account? "}
        <button onClick={() => window.switchToSignup()}>
          {" Register "}
        </button>
      </p>
    </div>
  </dialog>
<dialog id={"signupModal"} className={"modal-dialog"}>
    <div className={"modal-box"}>
      <button className={"close-modal"} onClick={() => window.closeSignup()}>
        <i className={"fa-solid fa-xmark"}></i>
      </button>
      <div className={"modal-logo"}>
        {" LOCO"}
        <span>
          {"FLIX"}
        </span>
      </div>
      <h2>
        {" Create Account "}
      </h2>
      <p className={"modal-description"}>
        {" Register to start your LocoFlix journey. "}
      </p>
      <form onSubmit={(event) => window.registerUser(event)}>
        <div className={"input-group"}>
          <label htmlFor={"registerName"}>
            {" Full Name "}
          </label>
          <div className={"input-wrapper"}>
            <i className={"fa-solid fa-user"}></i>
            <input type={"text"} id={"registerName"} placeholder={"Enter your name"} required />
          </div>
        </div>
        <div className={"input-group"}>
          <label htmlFor={"registerEmail"}>
            {" Email "}
          </label>
          <div className={"input-wrapper"}>
            <i className={"fa-solid fa-envelope"}></i>
            <input type={"email"} id={"registerEmail"} placeholder={"Enter your email"} required />
          </div>
        </div>
        <div className={"input-group"}>
          <label htmlFor={"registerPassword"}>
            {" Password "}
          </label>
          <div className={"input-wrapper"}>
            <i className={"fa-solid fa-lock"}></i>
            <input type={"password"} id={"registerPassword"} placeholder={"Create a password"} minLength={"6"} required />
          </div>
        </div>
        <button type={"submit"} className={"modal-submit"}>
          {" Create Account "}
        </button>
      </form>
      <p className={"switch-account"}>
        {" Already have an account? "}
        <button onClick={() => window.switchToLogin()}>
          {" Sign In "}
        </button>
      </p>
    </div>
  </dialog>
<dialog id={"premiumModal"} className={"modal-dialog"}>
    <div className={"premium-modal-box"}>
      <button className={"close-modal"} onClick={() => window.closePremium()}>
        <i className={"fa-solid fa-xmark"}></i>
      </button>
      <i className={"fa-solid fa-crown premium-crown"}></i>
      <p className={"section-label"}>
        {" PREMIUM "}
      </p>
      <h2>
        {" Choose Your Plan "}
      </h2>
      <div className={"plans"}>
        <article className={"plan"}>
          <h3>
            {" Monthly "}
          </h3>
          <strong>
            {" ₹149 "}
          </strong>
          <p>
            {" per month "}
          </p>
          <button onClick={() => window.choosePlan('Monthly')}>
            {" Choose Plan "}
          </button>
        </article>
        <article className={"plan popular-plan"}>
          <span>
            {" POPULAR "}
          </span>
          <h3>
            {" Yearly "}
          </h3>
          <strong>
            {" ₹999 "}
          </strong>
          <p>
            {" per year "}
          </p>
          <button onClick={() => window.choosePlan('Yearly')}>
            {" Choose Plan "}
          </button>
        </article>
        <article className={"plan"}>
          <h3>
            {" Lifetime "}
          </h3>
          <strong>
            {" ₹2999 "}
          </strong>
          <p>
            {" One time "}
          </p>
          <button onClick={() => window.choosePlan('Lifetime')}>
            {" Choose Plan "}
          </button>
        </article>
      </div>
    </div>
  </dialog>
    </>
  );
}
