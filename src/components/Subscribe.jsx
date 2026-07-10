import React from 'react';
import { db } from '../firebase/init';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

function Subscribe() {
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();

    // to avoid spaces
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setMessage('Please enter your email');
      return;
    }

    try {
      const subscriberRef = doc(db, 'subscribers', trimmedEmail);
      const subscriberSnap = await getDoc(subscriberRef);

      if (subscriberSnap.exists()) {
        setMessage('This email is already subscribed.');
        return;
      }

      await setDoc(subscriberRef, {
        email: trimmedEmail,
        createdAt: serverTimestamp(),
      });

      setMessage('Thanks for subscribing!');
      setEmail('');
    } catch (error) {
      console.error('Firebase error:', error);
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="subscribe">
      <div className="container subscribe__container">
        <div className="row subscribe__row">
          <div className="section__text section__text--subscribe">
            <h1 className="section__title section__title--subscribe">
              Subscribe to our newsletter.
            </h1>
            <p className="section__para section__para--subscribe">
              Sign up with your email address to receive news and updates.
            </p>

            <form className="input-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Email Address"
                className="email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button className="button-input" type="submit">
                <span className="button-text anchor__link--login">Sign Up</span>
              </button>
            </form>

            {message && <p>{message}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Subscribe;
