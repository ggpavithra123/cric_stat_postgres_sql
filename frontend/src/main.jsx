import React from 'react'
import ReactDOM from 'react-dom/client'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import App from './App.jsx'
import './style.css'

// Initialize Stripe with the publishable key
// In production, you should get this from your backend config endpoint
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51SSDo3EUOh5pd4iWLRJxjJ3VKg7DyIt9CNkecr8s27LD7JmZGYmrnAhZjdSLSAlXMzslUalErIa7iHw9zDSeNFYU00XoSiT34N';
const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <Elements stripe={stripePromise}>
      <App />
    </Elements>
  </React.StrictMode>,
)

