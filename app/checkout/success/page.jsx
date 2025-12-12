"use client";

import { useSearchParams } from "next/navigation";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="max-w-xl mx-auto mt-20 p-6 text-center">
      <h1 className="text-3xl font-bold text-green-600">Payment Successful 🎉</h1>

      <p className="mt-4 text-lg">Thank you! Your payment has been completed.</p>

      {sessionId && (
        <p className="mt-2 text-gray-600">
          Session ID: <span className="font-mono">{sessionId}</span>
        </p>
      )}

      <a
        href="/"
        className="mt-6 inline-block bg-blue-600 text-white px-6 py-2 rounded"
      >
        Go Back Home
      </a>
    </div>
  );
}
