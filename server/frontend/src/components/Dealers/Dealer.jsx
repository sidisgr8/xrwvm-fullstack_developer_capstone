import React from "react";
export default function Dealer({ dealer, reviews, user }) {
  return (
    <>
      <h1>{dealer.full_name}</h1>
      <p>
        {dealer.address}, {dealer.city}, {dealer.state} {dealer.zip}
      </p>
      {user && (
        <a className="button" href={"/postreview/" + dealer.id}>
          Post Review
        </a>
      )}
      <h2>Customer reviews</h2>
      {reviews.map((r) => (
        <article key={r.id}>
          <strong>{r.name}</strong> · {r.car_make} {r.car_model} {r.car_year}
          <b className={r.sentiment}>{r.sentiment}</b>
          <p>{r.review}</p>
        </article>
      ))}
    </>
  );
}
