import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';

// Load environment variables in this module
dotenv.config();

const router = express.Router();

// Lazy initialization of Stripe - only create when needed
const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('⚠️  STRIPE_SECRET_KEY is not set in environment variables');
    return null;
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

// Create payment intent for buying players
router.post('/create-payment-intent', async (req, res) => {
  const stripe = getStripe();
  if (!stripe) {
    return res.status(500).json({
      success: false,
      error: 'Stripe is not configured. Please set STRIPE_SECRET_KEY in environment variables.'
    });
  }
  try {
    const { playerIds, totalAmount } = req.body;

    if (!playerIds || !Array.isArray(playerIds) || playerIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Player IDs are required'
      });
    }

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Valid total amount is required'
      });
    }

    // Convert amount to cents (Stripe uses cents)
    const amountInCents = Math.round(totalAmount * 100);

    // Create Payment Intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: 'usd',
      metadata: {
        playerIds: JSON.stringify(playerIds),
        playerCount: playerIds.length.toString()
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create payment intent'
    });
  }
});

// Create Checkout Session (alternative method)
router.post('/create-checkout-session', async (req, res) => {
  const stripe = getStripe();
  if (!stripe) {
    return res.status(500).json({
      success: false,
      error: 'Stripe is not configured. Please set STRIPE_SECRET_KEY in environment variables.'
    });
  }
  try {
    const { playerIds, totalAmount, playerNames } = req.body;

    if (!playerIds || !Array.isArray(playerIds) || playerIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Player IDs are required'
      });
    }

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Valid total amount is required'
      });
    }

    // Convert amount to cents
    const amountInCents = Math.round(totalAmount * 100);

    // Create line items for Stripe Checkout
    const lineItems = [{
      price_data: {
        currency: 'usd',
        product_data: {
          name: `Cricket Players Purchase (${playerIds.length} player${playerIds.length > 1 ? 's' : ''})`,
          description: playerNames ? playerNames.join(', ') : 'Cricket players from Player Market',
        },
        unit_amount: amountInCents,
      },
      quantity: 1,
    }];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.headers.origin || 'http://localhost:5175'}/?payment-success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin || 'http://localhost:5175'}/market?canceled=true`,
      metadata: {
        playerIds: JSON.stringify(playerIds),
        playerCount: playerIds.length.toString()
      },
    });

    res.json({
      success: true,
      sessionId: session.id,
      url: session.url
    });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to create checkout session'
    });
  }
});

// Verify payment status
router.get('/verify-payment/:paymentIntentId', async (req, res) => {
  const stripe = getStripe();
  if (!stripe) {
    return res.status(500).json({
      success: false,
      error: 'Stripe is not configured. Please set STRIPE_SECRET_KEY in environment variables.'
    });
  }
  try {
    const { paymentIntentId } = req.params;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    res.json({
      success: true,
      status: paymentIntent.status,
      amount: paymentIntent.amount / 100, // Convert back to dollars
      metadata: paymentIntent.metadata
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to verify payment'
    });
  }
});

// Get checkout session details
router.get('/session/:sessionId', async (req, res) => {
  const stripe = getStripe();
  if (!stripe) {
    return res.status(500).json({
      success: false,
      error: 'Stripe is not configured. Please set STRIPE_SECRET_KEY in environment variables.'
    });
  }
  try {
    const { sessionId } = req.params;

    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ['payment_intent']
    });

    // Parse player IDs from metadata
    let playerIds = [];
    if (session.metadata && session.metadata.playerIds) {
      try {
        playerIds = JSON.parse(session.metadata.playerIds);
      } catch (e) {
        console.error('Error parsing playerIds:', e);
      }
    }

    res.json({
      success: true,
      sessionId: session.id,
      amount: session.amount_total / 100, // Convert back to dollars
      currency: session.currency,
      status: session.payment_status,
      playerIds: playerIds,
      playerCount: session.metadata?.playerCount || playerIds.length,
      timestamp: new Date(session.created * 1000).toISOString(),
      metadata: session.metadata
    });
  } catch (error) {
    console.error('Error retrieving session:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve session details'
    });
  }
});

// Webhook endpoint for Stripe events
// Note: This route must be registered BEFORE express.json() middleware in server.js
// For now, we'll handle it with express.raw() here
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const stripe = getStripe();
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(500).json({
      success: false,
      error: 'Stripe webhook is not configured.'
    });
  }
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log('PaymentIntent succeeded:', paymentIntent.id);
      console.log('Player IDs:', paymentIntent.metadata.playerIds);
      // Here you would typically update your database, send confirmation emails, etc.
      break;
    case 'checkout.session.completed':
      const session = event.data.object;
      console.log('Checkout session completed:', session.id);
      console.log('Player IDs:', session.metadata.playerIds);
      // Handle successful checkout - update database, send emails, etc.
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

// Get Stripe public key for frontend
router.get('/config', (req, res) => {
  res.json({
    success: true,
    publishableKey: process.env.STRIPE_FRONTEND_KEY
  });
});

export default router;

