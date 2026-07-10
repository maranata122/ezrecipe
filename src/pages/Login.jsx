import React from 'react';
import LoginNav from '../components/LoginNav';
import { auth, db } from '../firebase/init';
import { doc, getDoc } from 'firebase/firestore';
import { signInWithEmailAndPassword } from 'firebase/auth';

function Login() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassowrd = password.trim();

    if (!trimmedEmail) {
      setMessage('please enter your email');
      return;
    }

    if (!trimmedPassowrd) {
      setMessage('please enter your password');
      return;
    }

    try {
      setLoading(true);
      setMessage('');

      const userCredential = await signInWithEmailAndPassword(
        auth,
        trimmedEmail,
        trimmedPassowrd
      );

      const user = userCredential.user;
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const userData = userDocSnap.data();
        setMessage('Login successful! Welcome back ' + userData.name);
        setTimeout(() => {
          window.location.href = '/recipes';
        }, 1500);
      } else {
        console.warn('No user document found for email:', user.email);
      }
      setEmail('');
      setPassword('');

      return userCredential;
    } catch (error) {
      console.error('Firebase error:', error);

      if (error.code === 'auth/user-not-found') {
        setMessage('This email is not registered.');
      } else if (error.code === 'auth/invalid-email') {
        setMessage('Please enter a valid email.');
      } else if (error.code === 'auth/invalid-credential') {
        setMessage('Email or password is incorrect. please try again.');
      } else {
        setMessage('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <LoginNav />
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p className="loading-text">signinsdg in...</p>
        </div>
      )}
      <div className="login-page">
        <div className="login__card">
          <h2 className="login__title">Login</h2>
          <form className="input-form--login" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email Address"
              className="email-input--login"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="password-input--login"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="login__buttons">
              <button
                className="button-input button-input--login"
                type="submit"
                disabled={loading}
              >
                <span className="button-text">
                  {' '}
                  {loading ? 'Signing in...' : 'Sign In'}
                </span>
              </button>
              <button
                className="button-input button-input--login"
                type="button"
                onClick={() => (window.location.href = '/signup')}
              >
                <span className="button-text">Create Account</span>
              </button>
            </div>
          </form>
          {message && <p>{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default Login;
