"use client";

import BookingForm from "./BookingForm";

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <BookingForm />
      </div>
    </div>
  );
}