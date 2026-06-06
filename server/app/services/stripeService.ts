const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

module.exports = async (event, ctx) => {
  const { products } = event.body;

  const lineItems = products.map(product => ({
    price_data: {
      currency: 'usd',
      product_data: {
        product: product.id,
      },
      unit_amount: calculatePrice(product.id), // Implement a function to calculate the price
    },
    quantity: product.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: lineItems,
    mode: 'payment',
    success_url: 'https://your-app.com/success',
    cancel_url: 'https://your-app.com/cancel',
  });

  return {
    statusCode: 200,
    body: JSON.stringify({ sessionId: session.id }),
  };
};
