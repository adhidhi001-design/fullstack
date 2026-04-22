import React from 'react';

const Signup = () => {
  return (
    <div>
      <h3>Signup</h3>

      <label>
        Name:
        <input type="text" name="name" />
      </label>
      <br /><br />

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

      <button type="button">Signup</button>
    </div>
  );
};

export default Signup;
