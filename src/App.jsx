import React, { useState, useEffect } from "react";
import ResultPage from "./pages/ResultPage";
import PaymentPage from "./pages/PaymentPage";
import TransferPage from "./pages/TransferPage";
import "./App.css";

export default function App() {
  const defaultResult = {
    zakatAmount: 500,
    nisabStatus: "Eligible",
    method: "Working Capital",
  };

  const [page, setPage] = useState("result");
  const [result, setResult] = useState(defaultResult);
  const [payment, setPayment] = useState({
    paymentId: "PAY-2026-001",
    amount: 500,
    gateway: "FPX / Online Banking",
    status: "Pending",
  });
  const [transfer, setTransfer] = useState({
    transferId: "TRF-2026-001",
    bankName: "Maybank",
    zakatOrganization: "Kelantan Zakat Organization",
    status: "Pending",
  });

  useEffect(() => {
    const savedResult = localStorage.getItem("zakat-result");
    if (savedResult) {
      const parsedResult = JSON.parse(savedResult);
      setResult(parsedResult);
      setPayment((prev) => ({
        ...prev,
        amount: parsedResult.zakatAmount,
      }));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("zakat-result", JSON.stringify(result));
    alert("Calculation result saved successfully.");
  };

  const handleReset = () => {
    localStorage.removeItem("zakat-result");
    setResult({
      zakatAmount: 0,
      nisabStatus: "Not calculated",
      method: "Working Capital",
    });
    setPayment({
      paymentId: "PAY-2026-001",
      amount: 0,
      gateway: "FPX / Online Banking",
      status: "Pending",
    });
    setTransfer({
      transferId: "TRF-2026-001",
      bankName: "Maybank",
      zakatOrganization: "Kelantan Zakat Organization",
      status: "Pending",
    });
    setPage("result");
    alert("Calculation has been reset.");
  };

  const handleProceedToPayment = () => {
    setPayment((prev) => ({
      ...prev,
      amount: result.zakatAmount,
    }));
    setPage("payment");
  };

  const handlePaymentSuccess = () => {
    setPayment((prev) => ({
      ...prev,
      status: "Success",
    }));

    setTransfer((prev) => ({
      ...prev,
      status: "Success",
    }));

    setPage("transfer");
  };

  const handleBackToResult = () => {
    setPage("result");
  };

  return (
    <div className="app-shell">
      {page === "result" && (
        <ResultPage
          result={result}
          onSave={handleSave}
          onReset={handleReset}
          onProceed={handleProceedToPayment}
        />
      )}

      {page === "payment" && (
        <PaymentPage
          payment={payment}
          onPay={handlePaymentSuccess}
          onBack={handleBackToResult}
        />
      )}

      {page === "transfer" && (
        <TransferPage transfer={transfer} onBack={handleBackToResult} />
      )}
    </div>
  );
}