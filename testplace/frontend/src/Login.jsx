import './Login.css';

export default function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Login to AniMate</h2>
        <form>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button type="submit">Log In</button>
        </form>
      </div>
    </div>
  );
}
