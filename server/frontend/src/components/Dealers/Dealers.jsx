import React, { useState } from "react";
export default function Dealers({ dealers, user }) {
  const [state, filter] = useState("");
  return (
    <>
      <h1>Find a dealership</h1>
      <label>
        State{" "}
        <select value={state} onChange={(e) => filter(e.target.value)}>
          <option value="">All states</option>
          {[...new Set(dealers.map((d) => d.state))].sort().map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <table>
        <thead>
          <tr>
            <th>Dealer</th>
            <th>City</th>
            <th>Address</th>
            <th>State</th>
            <th>ZIP</th>
            {user && <th>Reviews</th>}
          </tr>
        </thead>
        <tbody>
          {dealers
            .filter((d) => !state || d.state === state)
            .map((d) => (
              <tr key={d.id}>
                <td>
                  <a href={"/dealer/" + d.id}>{d.full_name}</a>
                </td>
                <td>{d.city}</td>
                <td>{d.address}</td>
                <td>{d.state}</td>
                <td>{d.zip}</td>
                {user && (
                  <td>
                    <a href={"/postreview/" + d.id}>Post Review</a>
                  </td>
                )}
              </tr>
            ))}
        </tbody>
      </table>
    </>
  );
}
