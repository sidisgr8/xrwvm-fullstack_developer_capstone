import React, { useState } from "react";
export default function PostReview({ dealer, cars, submit }) {
  const [index, setIndex] = useState(0);
  const selected = cars[index];
  return (
    <form onSubmit={(e) => submit(e, "add_review")}>
      <h1>Post Review</h1>
      <h2>{dealer.full_name}</h2>
      <input type="hidden" name="dealership" value={dealer.id} />
      <label>
        Review
        <textarea name="review" required rows="3" />
      </label>
      <label>
        Vehicle
        <select onChange={(e) => setIndex(e.target.value)}>
          {cars.map((c, i) => (
            <option key={i} value={i}>
              {c.make} {c.model} · {c.year}
            </option>
          ))}
        </select>
      </label>
      {selected && (
        <>
          <input name="car_make" type="hidden" value={selected.make} />
          <input name="car_model" type="hidden" value={selected.model} />
          <input name="car_year" type="hidden" value={selected.year} />
        </>
      )}
      <label>
        Purchase date
        <input type="date" name="purchase_date" />
      </label>
      <button>Post Review</button>
    </form>
  );
}
