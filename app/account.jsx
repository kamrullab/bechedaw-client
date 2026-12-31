import { api, values } from "./api";
export default function Account({ register, sell, run }) {
  return (
    <form
      className="panel"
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
      <h2>{register ? "Create account" : "Welcome back"}</h2>
      {register && (
        <>
          <input
            required
            minLength={2}
            maxLength={100}
            name="name"
            placeholder="Full name"
          />
          <input
            type="url"
            name="image"
            pattern="https://.+"
            placeholder="HTTPS profile photo URL"
            required
          />
          <select name="role" defaultValue={sell ? "seller" : "user"}>
            <option value="user">I want to Buy</option>
            <option value="seller">I want to Sell</option>
          </select>
        </>
      )}
      <input required type="email" name="email" placeholder="Email" />
      <input
        required
        name="password"
        type="password"
        minLength={6}
        pattern={register ? "(?=.*[a-z])(?=.*[A-Z]).{6,}" : undefined}
        placeholder="Password"
      />
      {register && (
        <small>6+ characters including uppercase and lowercase letters</small>
      )}
      <button className="button">{register ? "Register" : "Login"}</button>
      <a href={register ? "/login" : "/register"}>
        {register ? "Already registered? Login" : "Create account"}
      </a>
    </form>
  );
}
