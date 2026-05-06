# Stripe Payment Gateway Setup

## Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=3000
STRIPE_SECRET_KEY=sk_test_51SSDo3EUOh5pd4iWU9fCzuHntobF7cSA4romZvBd9F5U7NfnXnvyfqYKoH1PCrEbE4kh0Bj9rcup2PxUwCxNOi8C005Xgy6kZ9
STRIPE_WEBHOOK_SECRET=whsec_e1b184cb1707973a0b98748e8d5131a97c19908a6300c0f3418fdfbd7bb7e268
STRIPE_FRONTEND_KEY=pk_test_51SSDo3EUOh5pd4iWLRJxjJ3VKg7DyIt9CNkecr8s27LD7JmZGYmrnAhZjdSLSAlXMzslUalErIa7iHw9zDSeNFYU00XoSiT34N
```

## Features

- **Stripe Checkout Integration**: Players can be purchased using Stripe's hosted checkout page
- **Payment Processing**: Secure payment processing with Stripe
- **Webhook Support**: Handles payment events via webhooks
- **Player Market**: Buy players based on their statistics

## API Endpoints

- `POST /api/payments/create-checkout-session` - Create a Stripe Checkout session
- `POST /api/payments/create-payment-intent` - Create a Payment Intent (alternative method)
- `GET /api/payments/verify-payment/:paymentIntentId` - Verify payment status
- `POST /api/payments/webhook` - Stripe webhook endpoint for payment events
- `GET /api/payments/config` - Get Stripe publishable key

## Testing

Use Stripe test cards:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future expiry date and any CVC

## Webhook Setup (for production)

1. Install Stripe CLI: `stripe listen --forward-to localhost:3000/api/payments/webhook`
2. Or configure webhook endpoint in Stripe Dashboard pointing to your production URL


















