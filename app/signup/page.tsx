import { signup } from "../actions/auth";

function Signup() {
  return (
    <form action={signup}>
      <input name="email" placeholder="email" />
      <input name="password" type="password" placeholder="password" />
      <button>Signup</button>
    </form>
  );
}

export default Signup;
