import axios from "axios";
import "./App.css";
import MyCalendar from "./calender";
import * as chat from "@botpress/chat";
import { useEffect, useState } from "react";
import StripeCardForm from "./components/stripeCard";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51RCStr2NglKwwMj9lFL4sTL18PUCVzzPXLdBOR8wXQWDIj6lY8bW3BGuUQkXrQNlJwHCRoXL2sylVXiTDr9IiXpc00p72UoFd6"
);

function App() {

  let xyz ="123";

  const obj ={
    name:"haseeb", 
    class:"MERN"
  }

  const [test,setTest] = useState("123");

  const handledownlaod = () => {
    axios
      .post(
        "https://dev-html2pdf.upworkdeveloper.com/create-pdf",
        {
          url: "https://wp.jaidenshannon.com/biojourney/view-report/?report_id=66fe7f1240517970cb532935&user=1",
        },
        {
          headers: {
            Authorization: "Bearer jksdadiwq!)&]te4",
          },
          responseType: "blob",
        }
      )
      .then((response) => {
        const blob = new Blob([response.data], { type: "application/pdf" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "generated.pdf";
        link.click();
        URL.revokeObjectURL(link.href);
      })
      .catch((error) => console.error(error));
  };

  const createClient = async () => {
    try {
      if (typeof window === "undefined") return;
      let client;
      await chat.Client.connect({
        apiUrl:
          "https://chat.botpress.cloud/bfdcdb9f-ce27-48bd-8e4a-b89785f5bb3f",
      })
        .then((res) => {
          client = res;
        })
        .catch((err) => {
          console.log(err);
        });
      return client;
    } catch (err) {}
  };

  useEffect(() => {
    createClient();
    return()=>{
      console.log("Unmount")
    }
  }, [test]);




  const handleOnClick=()=>{
    xyz=34;
    console.log("XYZ",xyz)
    setTest("345");
  }

  return (
    <div className="App">
      {/* <div>
        <button onClick={handledownlaod}>Download</button>
      </div> */}
      <h1>Stripe Card Setup</h1>
      <Elements stripe={stripePromise}>
        <StripeCardForm />
        

      </Elements>
      {xyz}
      <br/>
      {test}
      <br/>
      <button onClick={handleOnClick}>HANDLE CLICK</button>
    </div>
  );
}

export default App;
