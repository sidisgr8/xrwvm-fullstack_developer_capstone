const express = require("express");
const fs = require("fs");
const path = require("path");
const dealers = require("./data/dealerships.json").dealerships;
const reviews = require("./data/reviews.json").reviews.slice();
const journal =
  process.env.REVIEW_FILE || path.join(__dirname, "reviews.ndjson");
if (fs.existsSync(journal)) {
  for (const line of fs
    .readFileSync(journal, "utf8")
    .trim()
    .split("\n")
    .filter(Boolean))
    reviews.push(JSON.parse(line));
}
const app = express();
app.use(express.json({ limit: "16kb" }));
app.get("/fetchDealers", (req, res) => res.json(dealers));
app.get("/fetchDealers/:state", (req, res) =>
  res.json(
    dealers.filter((d) =>
      [d.state, d.st].some(
        (s) => s.toLowerCase() === req.params.state.toLowerCase(),
      ),
    ),
  ),
);
app.get("/fetchDealer/:id", (req, res) =>
  res.json(dealers.filter((d) => d.id === Number(req.params.id))),
);
app.get("/fetchReviews", (req, res) => res.json(reviews));
app.get("/fetchReviews/dealer/:id", (req, res) =>
  res.json(reviews.filter((r) => r.dealership === Number(req.params.id))),
);
app.post("/insert_review", (req, res) => {
  const {
    dealership,
    name,
    review,
    car_make,
    car_model,
    car_year,
    purchase_date,
  } = req.body;
  if (!dealers.some((d) => d.id === dealership) || !name || !review)
    return res.sendStatus(400);
  const row = {
    id: Math.max(0, ...reviews.map((r) => r.id)) + 1,
    dealership,
    name,
    review,
    car_make,
    car_model,
    car_year,
    purchase_date,
    purchase: !!purchase_date,
  };
  fs.appendFileSync(journal, JSON.stringify(row) + "\n");
  reviews.unshift(row);
  res.status(201).json(row);
});
app.listen(3030, process.env.BIND_ADDRESS || "127.0.0.1");
