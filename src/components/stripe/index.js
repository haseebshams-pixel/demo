import { useLocation } from "react-router";
import { useEffect } from "react";

function StripeCard() {
  const fetchAuth = async () => {
    window
      .open(
        "http://localhost:8000/api/gOAuth/auth?userId=667e5a9d60cadcf9ff67b3a9",
        "_self"
      )
      .focus();
  };
  const params = useLocation().search;
  useEffect(() => {
    if (params.includes("success")) {
      alert("Success");
    }
  }, []);
  return (
    <div className="App">
      <button onClick={fetchAuth}>Hit Api</button>
      <br />
      <a
        href={`https://connect.stripe.com/oauth/authorize?response_type=code&client_id=ca_QN2TOdqPNBzGPKhgFk8WvbrUrW6sqLx9&scope=read_write&state=667e5a9d60cadcf9ff67b3a9`}
      >
        Connect Stripe
      </a>
    </div>
  );
}

export default StripeCard;
