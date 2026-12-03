import React from 'react';
import { auth, db } from '../firebase/init';
import SignupNav from '../components/SignupNav';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

function Signup() {
  const [email, setEmail] = React.useState('');
  const [name, setName] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    // to avoid spaces
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setMessage('Please enter your full name');
      return;
    }

    if (!trimmedEmail) {
      setMessage('Please enter your email');
      return;
    }

    if (!password) {
      setMessage('Please enter a password');
      return;
    }

    try {
      setLoading(true);
      setMessage('');

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        trimmedEmail,
        password
      );
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: trimmedName,
      });

      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        name: trimmedName,
        email: trimmedEmail,
        createdAt: serverTimestamp(),
      });

      setMessage('Account created successfully!');
      setName('');
      setEmail('');
      setPassword('');
      setTimeout(() => {
        window.location.href = '/login';
      }, 1000);
    } catch (error) {
      console.error('Firebase error:', error);

      if (error.code === 'auth/email-already-in-use') {
        setMessage('This email is already registered.');
      } else if (error.code === 'auth/invalid-email') {
        setMessage('Please enter a valid email.');
      } else if (error.code === 'auth/weak-password') {
        setMessage('Password should be at least 6 characters.');
      } else {
        setMessage('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <SignupNav />
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p className="loading-text">Creating your account...</p>
        </div>
      )}

      <div className="login-page">
        <div className="login__card">
          <h2 className="login__title">Create Account</h2>
          <form className="input-form--login" onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Full Name"
              className="email-input--login"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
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
                  {loading ? 'Signing up...' : 'Sign up'}
                </span>
              </button>
            </div>
          </form>
          {message && <p>{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default Signup;
