"use client";

import { useEffect } from "react";
import api from "../../lib/api";

export default function CheckoutPage() {
  useEffect(() => {
    async function startCheckout() {
      try {
        const res = await api.post("/payment/checkout");
        window.location.href = res.data.url; // ⭐ Redirect user to Stripe
      } catch (err) {
        console.error(err);
        alert("You must be logged in to checkout");
        window.location.href = "/login";
      }
    }

    startCheckout();
  }, []);

  return (
    <div className="p-6 text-center text-xl">
      Redirecting to secure payment... 💳  
    </div>
  );
}
