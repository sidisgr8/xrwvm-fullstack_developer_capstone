import React from "react";

export default function Register({ submit }) {
  return (
    <form onSubmit={(event) => submit(event, "register")}>
      <h1>Sign-up</h1>
      <label>
        Username
        <input name="username" autoComplete="username" required />
      </label>
      <label>
        First Name
        <input name="first_name" autoComplete="given-name" required />
      </label>
      <label>
        Last Name
        <input name="last_name" autoComplete="family-name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength="8"
          required
        />
      </label>
      <button type="submit">Register</button>
    </form>
  );
}
