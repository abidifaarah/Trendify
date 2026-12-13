const catchAsyncError = require("../middlewares/catchAsyncErrors");

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);


// process stripe payments => /api/v1/payment/process
exports.processPayment = catchAsyncError(async (req, res, next) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: req.body.amount,
    currency: "usd",
    metadata: { integration_check: "accept_a_payment" },
  });

  res.status(200).json({
    success: true,
    clientSecret: paymentIntent.client_secret,
  });
});

// send stripe API key => /api/v1/stripeapi
exports.sendStripeApi = catchAsyncError(async (req, res, next) => {
  if (!process.env.STRIPE_API_KEY) {
    console.error("STRIPE_API_KEY is not set in the environment variables");
    return res.status(500).json({
      success: false,
      error: "Stripe API key is not configured",
    });
  }

  res.status(200).json({
    success: true,
    stripeApiKey: process.env.STRIPE_API_KEY,
  });
  console.log(process.env);
});