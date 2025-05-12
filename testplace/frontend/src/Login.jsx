import './Login.css';
import NekoCard from './NekoCard';

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-card">
          <img src="/logo.webp" alt="AniMate Logo" className="login-logo" />
          <h2>Login to AniMate</h2>
          <form>
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Password" />
            <button type="submit">Log In</button>
          </form>
        </div>
      </div>
      <div className="login-right">
        <NekoCard />
      </div>
    </div>
  );
}
