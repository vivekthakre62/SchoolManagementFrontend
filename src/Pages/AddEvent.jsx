import React, { useState } from "react";

export default function AddEvent() {
const user = JSON.parse(localStorage.getItem("user")); 
const token=JSON.parse(localStorage.getItem("token"));
console.log("user is",user);
console.log("Token is",token);
  const [event, setEvent] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: ""
  });

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEvent({ ...event, [name]: value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault(); 
   console.log('add event user',user);
    try {
      const response = await fetch(`http://localhost:8080/api/event/add/${user.email}`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(event),
      });
      console.log(response);
      

      if (response.ok) {
        alert("✅ Event added successfully!");
        setEvent({ title: "", description: "", date: "", time: "", location: "" });
      } else {
        alert("❌ Failed to add event");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Add Event</h2>

        <input
          type="text"
          name="title"
          value={event.title}
          onChange={handleChange}
          placeholder="Event Title"
          className="w-full p-2 mb-4 border rounded-lg"
          required
        />

        <textarea
          name="description"
          value={event.description}
          onChange={handleChange}
          placeholder="Event Description"
          className="w-full p-2 mb-4 border rounded-lg"
          rows="3"
          required
        />

        <input
          type="date"
          name="date"
          value={event.date}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded-lg"
          required
        />

        <input
          type="time"
          name="time"
          value={event.time}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded-lg"
          required
        />

        <input
          type="text"
          name="location"
          value={event.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full p-2 mb-4 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Event
        </button>
      </form>
    </div>
  );
}
