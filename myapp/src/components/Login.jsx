import React from 'react';

const Login = () => {
  return (
    <div>
      <h3>Login</h3>

      <label>
        Username:
        <input type="text" name="username" />
      </label>
      <br /><br />

      <label>
        Password:
        <input type="password" name="password" />
      </label>
      <br /><br />

      <button type="button">Login</button>
    </div>
  );
};

export default Login;




