import React, { useEffect, useState } from "react";

function DonationManager() {
  const [donations, setDonations] = useState([]);
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");

  
  const API_URL = import.meta.env.VITE_BACKEND_URL;

 
  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setDonations(data))
      .catch((error) => console.error("Error fetching donations:", error));
  }, []);

 
  const handleAddDonation = (e) => {
    e.preventDefault();

    const newDonation = { donorName, amount };

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newDonation),
    })
      .then((response) => response.json())
      .then((savedDonation) => {
        setDonations([...donations, savedDonation]);
        setDonorName("");
        setAmount("");
      })
      .catch((error) => console.error("Error adding donation:", error));
  };

  const handleDeleteDonation = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    })
      .then(() => setDonations(donations.filter((d) => d.id !== id)))
      .catch((error) => console.error("Error deleting donation:", error));
  };

  return (
    <div>
      <h1>Donation Manager</h1>

      <form onSubmit={handleAddDonation}>
        <input
          type="text"
          placeholder="Donor Name"
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">Add Donation</button>
      </form>

      <ul>
        {donations.map((donation) => (
          <li key={donation.id}>
            {donation.donorName} - ₹{donation.amount}
            <button onClick={() => handleDeleteDonation(donation.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonationManager;
