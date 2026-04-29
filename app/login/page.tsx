import { login } from "../actions/auth";

function Login() {
  return (
    <form action={login}>
      <input name="email" placeholder="email" />
      <input name="password" type="password" placeholder="password" />
      <button>Login</button>
    </form>
  );
}

export default Login;
