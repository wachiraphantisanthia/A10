"use client";

import { removeBooking } from "@/redux/features/bookSlice";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";

export default function BookingList() {
  const bookItems = useSelector((state: RootState) => state.bookSlice.bookItems);
  const dispatch = useDispatch();

  if (bookItems.length === 0) {
    return (
      <div className="text-center text-white text-2xl mt-10">
        No Venue Booking
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookItems.map((item, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 text-white space-y-2"
        >
          <p><span className="text-gray-400">Name:</span> {item.nameLastname}</p>
          <p><span className="text-gray-400">Tel.:</span> {item.tel}</p>
          <p><span className="text-gray-400">Venue:</span> {item.venue}</p>
          <p><span className="text-gray-400">Date:</span> {item.bookDate}</p>
          <button
            onClick={() => dispatch(removeBooking(item))}
            className="mt-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
          >
            Cancel Booking
          </button>
        </div>
      ))}
    </div>
  );
}