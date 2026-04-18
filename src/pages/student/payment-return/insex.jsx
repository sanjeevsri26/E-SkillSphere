// PaypalPaymentReturnPage.jsx

import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { captureAndFinalizePaymentService } from "@/services";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function PaypalPaymentReturnPage() {

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const paymentId = params.get("paymentId");
  const payerId = params.get("PayerID");

  useEffect(() => {

    console.log("Full URL:", window.location.href);
    console.log("paymentId:", paymentId);
    console.log("payerId:", payerId);

    if (paymentId && payerId) {

      async function capturePayment() {

        const currentOrderId = JSON.parse(
          sessionStorage.getItem("currentOrderId")
        );

        console.log("orderId:", currentOrderId);

        if (!currentOrderId) {
          console.error("Order ID missing!");
          return;
        }

        try {
          const response = await captureAndFinalizePaymentService({
            paymentId,
            payerId,
            orderId: currentOrderId,
          });

          console.log("API Response:", response);

          if (response?.success) {
            sessionStorage.removeItem("currentOrderId");

            // ✅ SUCCESS REDIRECT
            window.location.href = "/student-courses";
          }

        } catch (error) {
          console.error("Capture Error:", error);
        }
      }

      capturePayment();
    }

  }, [paymentId, payerId]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Processing payment... Please Wait
        </CardTitle>
      </CardHeader>
    </Card>
  );
}

export default PaypalPaymentReturnPage;