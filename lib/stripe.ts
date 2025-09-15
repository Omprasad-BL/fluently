import Stripe from "stripe";
export const stripe = new Stripe(process.env.STRIPE_API_KEY!, {
  apiVersion: "2023-10-16",
  typescript: true,
});

// STRIPE NOTE BEFORE RUNNING IN TESTING MODE IN CMD LINE
// step 1 stripe login
// step 2 stripe listen --forward-to localhost:3000/api/webhooks/stripe
// step 3 goto dashboard and aprove CMD prompt is authenticated access information