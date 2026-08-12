import React, { useEffect, useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import axios from "axios";

const StripeCardForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState(
    "seti_1RM9By2NglKwwMj9oO4aeTrw_secret_SGgZH745c2pmz3jnKwkDD19xPeD8YFU"
  );
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // useEffect(() => {
  //   axios
  //     .get("https://dev-rent-ride-local.upworkdeveloper.com/users/setup-intent")
  //     .then(({ data }) => {
  //       setClientSecret(data?.data?.clientSecret); // Assuming response has client_secret
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching client secret:", err);
  //     });
  // }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(stripe, elements, clientSecret);
    if (!stripe || !elements || !clientSecret) return;

    setLoading(true);
    // const result = await stripe.confirmCardSetup(clientSecret, {
    //   payment_method: {
    //     card: elements.getElement(CardElement),
    //   },
    // });

    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });

    console.log(paymentMethod);
    if (paymentMethod.card.funding !== "credit") {
      setMessage("Only credit cards are accepted.");
      setLoading(false);
      return;
    }

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Card setup successful!");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
      <CardElement />
      <button
        type="submit"
        disabled={!stripe || loading}
        style={{ marginTop: 20 }}
      >
        {loading ? "Processing..." : "Save Card"}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
};

export default StripeCardForm;
