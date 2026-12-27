import React, { useEffect, useState } from "react";
import Dealers from "./components/Dealers/Dealers";
import Dealer from "./components/Dealers/Dealer";
import PostReview from "./components/Dealers/PostReview";
import Register from "./components/Register/Register";

async function api(route, options) {
  const response = await fetch("/djangoapp/" + route, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

export default function App() {
  const [state, set] = useState(null),
    [error, fail] = useState("");
  const [, page, num] = window.location.pathname.split("/");
  useEffect(() => {
    const load = async () => {
      const { userName: user } = await api("me");
      const { dealers } = await api("get_dealers");
      const dealer = dealers.find((d) => d.id === Number(num));
      const { reviews } =
        page === "dealer" ? await api("reviews/dealer/" + num) : {};
      const { CarModels: cars } =
        page === "postreview" ? await api("get_cars") : {};
      set({ user, dealers, dealer, reviews, cars });
    };
    load().catch((e) => fail(e.message));
  }, [num, page]);
  async function submit(event, route) {
    event.preventDefault();
    const csrf = document.cookie
      .split("; ")
      .find((x) => x.startsWith("csrftoken="));
    try {
      await api(route, {
        method: "POST",
        headers: { "X-CSRFToken": csrf?.split("=")[1] },
        body: new FormData(event.currentTarget),
      });
      window.location.assign(
        route === "add_review" ? "/dealer/" + num : "/dealers/",
      );
    } catch (e) {
      fail(e.message);
    }
  }
  if (!state) return <p>{error || "Loading dealerships…"}</p>;
  return (
    <>
      <style>
        {
          "body{margin:0;background:#f2f6fa;color:#15314a;font:16px/1.45 system-ui}nav{background:#132d48;color:white;padding:16px 6%;display:flex;align-items:center;gap:26px}nav a{color:white}nav strong{font-size:22px;margin-right:auto}a{color:#005f94;font-weight:600;text-decoration:none}main{margin:30px auto;width:88%;max-width:1190px}h1{font-size:34px;letter-spacing:-1px}table,article,main form{background:white;border-radius:12px;width:100%;border-spacing:0;margin:18px 0;overflow:hidden}article,main form{padding:24px;box-sizing:border-box}main form{max-width:620px;margin:auto}td,th{padding:13px 18px;text-align:left;border-bottom:1px solid #dee6ee}th{background:#d9e9ef}input,select,textarea,button,.button{padding:10px 15px;border:1px solid #afc5d4;border-radius:6px;font:inherit;background:white}button,.button{background:#086965;color:white;cursor:pointer;border:0;display:inline-block}label{display:block;margin-bottom:12px}main form :is(input,textarea,select){display:block;box-sizing:border-box;width:100%}main form input[type=hidden]{display:none}b{float:right;text-transform:capitalize}.positive{color:teal}.negative,[role=alert]{color:#9e2424}"
        }
      </style>
      <nav>
        <strong>Best Cars</strong>
        <a href="/">Dealerships</a>
        <a href="/about/">About Us</a>
        <a href="/contact/">Contact Us</a>
        {state.user ? (
          <>
            <span>{state.user}</span>
            <form onSubmit={(e) => submit(e, "logout")}>
              <button>Log out</button>
            </form>
          </>
        ) : (
          <>
            <a href="/login/">Log in</a>
            <a className="button" href="/register/">
              Sign up
            </a>
          </>
        )}
      </nav>
      <main>
        {error && <p role="alert">{error}</p>}
        {page === "register" ? (
          <Register submit={submit} />
        ) : page === "login" ? (
          <form onSubmit={(e) => submit(e, "login")}>
            <h1>Log in</h1>
            <label>
              Username
              <input name="username" required />
            </label>
            <label>
              Password
              <input name="password" type="password" required />
            </label>
            <button>Log in</button>
          </form>
        ) : page === "dealer" ? (
          <Dealer {...state} />
        ) : page === "postreview" && state.user ? (
          <PostReview {...state} submit={submit} />
        ) : (
          <Dealers {...state} />
        )}
      </main>
    </>
  );
}
