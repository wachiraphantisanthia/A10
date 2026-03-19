import BookingList from "@/components/BookingList";

export default function MyBookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-10">
          My Booking
        </h1>
        <BookingList />
      </div>
    </div>
  );
}