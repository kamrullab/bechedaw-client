import { api, values } from "./api";
import { useState } from "react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

export default function Account({ register, sell, run }) {
  const [visible, reveal] = useState(false);
  return (
    <form
      className={register ? "authCard signup" : "authCard"}
      onSubmit={(e) => {
        let { role, ...body } = values(e);
        run(async () => {
          if (register) body.wantsSeller = role === "seller";
          await api("auth/sign-" + (register ? "up" : "in") + "/email", body);

          sessionStorage.setItem(
            "notice",
            register ? "Account created" : "Signed in",
          );
          location.href = location.pathname.startsWith("/dashboard/")
            ? location.pathname
            : "/dashboard";
        });
      }}
    >
      <div className="authTitle">
        <img src="/favicon.svg" alt="" width="40" height="40" />
        <h1 className="pageTitle">{register ? "Create account" : "Welcome back"}</h1>
      </div>
      {register && (
        <>
          <label>Full name
            <input required minLength={2} maxLength={100} name="name" autoComplete="name" placeholder="Your name" />
          </label>
          <label>Account type
            <select name="role" defaultValue={sell ? "seller" : "user"}>
              <option value="user">I want to buy</option>
              <option value="seller">I want to sell</option>
            </select>
          </label>
          <label>Profile photo URL
            <input type="url" name="image" pattern="https://.+" placeholder="https://…" required />
          </label>
        </>
      )}
      <label>Email
        <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" />
      </label>
      <label className="authWide">Password
        <span className="passwordField">
          <input required name="password" type={visible ? "text" : "password"}
            autoComplete={register ? "new-password" : "current-password"}
            minLength={6} pattern={register ? "(?=.*[a-z])(?=.*[A-Z]).{6,}" : undefined}
            placeholder="Enter password" />
          <button type="button" aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => reveal(!visible)}>
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </span>
        {register && <small>Use 6+ characters with uppercase and lowercase letters.</small>}
      </label>
      <button className="button authWide">{register ? "Create account" : "Login"} <ArrowRight size={18} /></button>
      <div className="authSwitch authWide">
        {register ? "Already registered? " : "New to Bechedaw? "}
        <a href={register ? "/login" : "/register"}>{register ? "Login" : "Create account"}</a>
      </div>
    </form>
  );
}
