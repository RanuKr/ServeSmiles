import React, { useState, useEffect } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import toast, { Toaster } from "react-hot-toast";

export default function AdminPanel() {
  const [users, setUsers] = useState(0);
  const [volunteers, setVolunteers] = useState([]);
  const [ngos, setNgos] = useState(0);
  const [donations, setDonations] = useState(0);
  const [moneyDonations, setMoneyDonations] = useState([]);
  const [itemDonations, setItemDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentlyProcessing, setCurrentlyProcessing] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const donationSnapshot = await getDocs(collection(db, "donations"));
        let total = 0;
        const moneyList = [];
        const itemList = [];

        donationSnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.items) {
            itemList.push({ id: doc.id, ...data });
          } else {
            if (data.amount && !isNaN(data.amount)) {
              total += Number(data.amount);
            }
            moneyList.push({ id: doc.id, ...data });
          }
        });

        setDonations(total);
        setMoneyDonations(moneyList);
        setItemDonations(itemList);

        const volunteerSnapshot = await getDocs(collection(db, "volunteers"));
        const volunteerList = [];
        let approvedCount = 0;

        volunteerSnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.status === "approved") approvedCount += 1;
          volunteerList.push({ id: doc.id, ...data });
        });

        const ngoSnapshot = await getDocs(collection(db, "ngos"));
        setNgos(ngoSnapshot.size);

        setUsers(approvedCount);
        setVolunteers(volunteerList);
      } catch (error) {
        toast.error("Failed to fetch data");
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const updateVolunteerStatus = async (id, newStatus) => {
    try {
      setLoading(true);
      setCurrentlyProcessing(id);

      const volunteer = volunteers.find((v) => v.id === id);
      if (!volunteer) return toast.error("Volunteer not found");

      if (!validateEmail(volunteer.email)) {
        toast.error(`Invalid email for ${volunteer.name}`);
        return;
      }

      const docRef = doc(db, "volunteers", id);
      await updateDoc(docRef, { status: newStatus });

      const templateParams = {
        to_name: volunteer.name || "Volunteer",
        to_email: volunteer.email || "noemail@example.com",
        status: newStatus,
        message:
          newStatus === "approved"
            ? "Your volunteer application has been approved! Thank you for your support."
            : "We regret to inform you that your volunteer application has been rejected. Feel free to apply again in the future.",
      };

      await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(templateParams),
      });

      toast.success(`Volunteer ${newStatus}`);
    } catch (error) {
      console.error("Status update failed:", error);
      toast.error("Failed to update volunteer status");
    } finally {
      setLoading(false);
      setCurrentlyProcessing(null);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Toaster position="top-right" />
      <div className="flex flex-col flex-1">
        <div className="bg-white shadow p-4 text-xl font-bold text-gray-700">
          Admin Dashboard
        </div>

        <main className="p-6 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <Card title="Total Approved Volunteers" value={users} />
            <Card title="Total NGOs" value={ngos} />
            <Card title="Donations (₹)" value={donations.toLocaleString()} />
          </div>

          {/* Volunteers List */}
          <section className="bg-white shadow rounded-lg p-6 mt-4">
            <h2 className="text-lg font-semibold mb-4">Volunteers</h2>
            {loading && volunteers.length === 0 ? (
              <p>Loading volunteers...</p>
            ) : (
              <ul className="space-y-4 max-h-96 overflow-y-auto">
                {volunteers.length > 0 ? (
                  volunteers.map((volunteer) => (
                    <li
                      key={volunteer.id}
                      className="border-b pb-4 text-sm text-gray-700 flex flex-col sm:flex-row sm:justify-between"
                    >
                      <div>
                        <p>
                          <strong>{volunteer.name}</strong>{" "}
                          {volunteer.isNgo && (
                            <span className="text-indigo-600 text-xs font-semibold ml-1">
                              (NGO: {volunteer.ngoName})
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">
                          {volunteer.email || "No email provided"}
                        </p>
                        <p className="italic text-sm">{volunteer.message}</p>
                        <p
                          className={`mt-1 font-medium ${
                            volunteer.status === "approved"
                              ? "text-green-600"
                              : volunteer.status === "rejected"
                              ? "text-red-500"
                              : "text-yellow-600"
                          }`}
                        >
                          {volunteer.status || "pending"}
                        </p>
                        {volunteer.photoURL && (
                          <img
                            src={volunteer.photoURL}
                            alt="volunteer"
                            className="w-20 h-20 object-cover rounded mt-2"
                          />
                        )}
                      </div>
                      <div className="mt-2 sm:mt-0 sm:flex sm:flex-col sm:items-end">
                        {volunteer.status !== "approved" && (
                          <button
                            onClick={() =>
                              updateVolunteerStatus(volunteer.id, "approved")
                            }
                            disabled={
                              loading && currentlyProcessing === volunteer.id
                            }
                            className={`bg-green-500 text-white px-3 py-1 rounded text-xs mb-1 hover:bg-green-600 ${
                              loading &&
                              currentlyProcessing === volunteer.id
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                            }`}
                          >
                            {loading &&
                            currentlyProcessing === volunteer.id
                              ? "Processing..."
                              : "Approve"}
                          </button>
                        )}
                        {volunteer.status !== "rejected" && (
                          <button
                            onClick={() =>
                              updateVolunteerStatus(volunteer.id, "rejected")
                            }
                            disabled={
                              loading && currentlyProcessing === volunteer.id
                            }
                            className={`bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 ${
                              loading &&
                              currentlyProcessing === volunteer.id
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                            }`}
                          >
                            {loading &&
                            currentlyProcessing === volunteer.id
                              ? "Processing..."
                              : "Reject"}
                          </button>
                        )}
                      </div>
                    </li>
                  ))
                ) : (
                  <p>No volunteers found.</p>
                )}
              </ul>
            )}
          </section>

          {/* Money Donations */}
          <section className="bg-white shadow rounded-lg p-6 mt-6">
            <h2 className="text-lg font-semibold mb-4">Recent Money Donations</h2>
            <ul className="space-y-4 max-h-64 overflow-y-auto">
              {moneyDonations.length > 0 ? (
                moneyDonations.map((donation) => (
                  <li
                    key={donation.id}
                    className="border-b pb-2 text-sm text-gray-700"
                  >
                    <p>
                      <strong>{donation.name}</strong> donated{" "}
                      <strong>
                        {donation.amount} {donation.currency}
                      </strong>
                    </p>
                    <p className="text-xs text-gray-500">{donation.email}</p>
                    <p className="italic">{donation.message}</p>
                  </li>
                ))
              ) : (
                <p>No money donations found.</p>
              )}
            </ul>
          </section>

          {/* Item Donations */}
          <section className="bg-white shadow rounded-lg p-6 mt-6">
            <h2 className="text-lg font-semibold mb-4">Recent Item Donations</h2>
            <ul className="space-y-4 max-h-64 overflow-y-auto">
              {itemDonations.length > 0 ? (
                itemDonations.map((donation) => (
                  <li
                    key={donation.id}
                    className="border-b pb-2 text-sm text-gray-700"
                  >
                    <p>
                      <strong>{donation.name}</strong> donated{" "}
                      <strong>{donation.items}</strong>
                    </p>
                    <p className="text-xs text-gray-500">{donation.email}</p>
                    <p className="italic">{donation.message}</p>
                  </li>
                ))
              ) : (
                <p>No item donations found.</p>
              )}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white shadow rounded-lg p-6 text-center">
      <p className="text-gray-500 text-lg">{title}</p>
      <p className="text-3xl font-bold text-indigo-600">{value}</p>
    </div>
  );
}
