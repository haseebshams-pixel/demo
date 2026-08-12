import axios from "axios";
import React, { useState } from "react";
import { ClientSecret, SecretKey } from "../../utils/endpoints";

const LoginPaypal = () => {
  const [code, setCode] = useState(null);

  const redirect = () => {
    const clientId = ClientSecret;
    const redirectUri = encodeURIComponent(
      "https://test-react-app-cp.netlify.app/"
    );
    const url = encodeURIComponent(
      `https://www.sandbox.paypal.com/connect?flowEntry=static&client_id=${clientId}&scope=payouts&response_type=code&redirect_uri=${redirectUri}`
    );
    window.open(url, "_self");
  };

  const handleLogin = () => {
    const clientId = ClientSecret;
    const redirectUri = encodeURIComponent(
      "https://test-react-app-cp.netlify.app/"
    );
    const scope = encodeURIComponent(
      "openid profile email address https://uri.paypal.com/services/paypalattributes"
    );

    const oauthUrl = `https://www.sandbox.paypal.com/connect?flowEntry=static&client_id=${clientId}&scope=${scope}&response_type=code&redirect_uri=${redirectUri}`;

    // Open a mini window for OAuth login
    const width = 500;
    const height = 600;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    const oauthWindow = window.open(
      oauthUrl,
      "oauthWindow",
      `width=${width},height=${height},top=${top},left=${left}`
    );
    // Listen for messages from the mini window
    const handleMessage = (event) => {
      if (event.origin !== "https://test-react-app-cp.netlify.app") {
        return; // Only accept messages from your redirect URI
      }

      const { data } = event;

      if (data && data.code) {
        // OAuth code received
        setCode(data.code);
        exchangeCodeForToken(data.code); // Exchange code for access token
        // Close the mini window
        if (oauthWindow) {
          oauthWindow.close();
        }

        // Remove the event listener
        window.removeEventListener("message", handleMessage);
      }
    };

    // Add an event listener to receive messages
    window.addEventListener("message", handleMessage);
  };

  // Step 2: Function to exchange authorization code for access token
  const exchangeCodeForToken = async (code) => {
    const clientId = ClientSecret; // Replace with your client ID
    const clientSecret = SecretKey; // Replace with your client secret

    const redirectUri = encodeURIComponent(
      "https://test-react-app-cp.netlify.app/"
    );

    const tokenUrl = "https://api.sandbox.paypal.com/v1/oauth2/token";
    const basicAuth = btoa(`${clientId}:${clientSecret}`);

    const response = await fetch(tokenUrl, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basicAuth}`, // Base64 encoded clientId:clientSecret
        "Content-Type": "application/x-www-form-urlencoded",
      },
      // Send the authorization code received after user authorization
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: code, // The authorization code from the PayPal callback
        redirect_uri: redirectUri, // The same redirect URI used in the authorization request
      }),
    });

    const data = await response.json();
    console.log("Access Token Response:", data.access_token);
    // sendMoney(response.data.access_token); // Send money using the access token
  };

  // Step 3: Function to send money using the access token
  const sendMoney = async (accessToken) => {
    if (!accessToken) {
      console.error("Access token not available.");
      return;
    }

    const sendMoneyUrl = "https://api.sandbox.paypal.com/v1/payments/payment";
    const paymentData = {
      intent: "sale",
      payer: {
        payment_method: "paypal",
      },
      transactions: [
        {
          amount: {
            total: 10,
            currency: "USD",
          },
          payee: {
            email: "t1@personal.com",
          },
        },
      ],
      redirect_urls: {
        return_url: "https://test-react-app-cp.netlify.app/success", // Replace with your return URL
        cancel_url: "https://test-react-app-cp.netlify.app/cancel", // Replace with your cancel URL
      },
    };

    try {
      const response = await axios.post(sendMoneyUrl, paymentData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });
      console.log("Payment Response:", response.data);
      // Handle the successful payment response
    } catch (error) {
      console.error("Error sending money:", error.response.data);
    }
  };

  return (
    <div>
      <button onClick={handleLogin}>Login with PayPal</button>
      {code && <div>OAuth Code: {code}</div>}
    </div>
  );
};

export default LoginPaypal;
