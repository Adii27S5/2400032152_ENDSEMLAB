import React, { useState, useCallback } from "react";

function ChildButton({ label, handleClick }) {
  console.log(`${label} button rendered`);
  return <button onClick={handleClick}>{label}</button>;
}

export default function EventBooking() {
  const [count, setCount] = useState(0);

  // useCallback prevents recreation of these functions on every render
  const handleBookEvent = useCallback(() => {
    console.log("Event Booked!");
  }, []);

  const handleCancelEvent = useCallback(() => {
    console.log("Event Cancelled!");
  }, []);

  return (
    <div>
      <h2>Event Booking Portal</h2>

      <ChildButton label="Book Event" handleClick={handleBookEvent} />
      <ChildButton label="Cancel Event" handleClick={handleCancelEvent} />

      <hr />

      {/* This button changes state → causes re-render */}
      <button onClick={() => setCount(count + 1)}>
        Re-render Parent ({count})
      </button>
    </div>
  );
}