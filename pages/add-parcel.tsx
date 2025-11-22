import { useState, useEffect } from "react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";
import { useRouter } from "next/router";

export default function AddParcel() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  const [trackingNumber, setTrackingNumber] = useState("");
  const [carrier, setCarrier] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) router.push("/login");
      else setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const addParcel = async () => {
    if (!trackingNumber || !carrier) {
      alert("Please fill all fields");
      return;
    }

    await addDoc(collection(db, "parcels"), {
      userId: user.uid,
      trackingNumber,
      carrier,
      status,
      createdAt: Date.now(),
      lastChecked: Date.now(),
    });

    alert("Parcel added!");
    router.push("/list-parcels");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Add New Parcel</h1>

      <input
        placeholder="Tracking Number"
        value={trackingNumber}
        onChange={(e) => setTrackingNumber(e.target.value)}
        style={{ display: "block", margin: "10px 0", padding: 10 }}
      />

      <input
        placeholder="Carrier (e.g. Royal Mail, Hermes)"
        value={carrier}
        onChange={(e) => setCarrier(e.target.value)}
        style={{ display: "block", margin: "10px 0", padding: 10 }}
      />

      <button
        onClick={addParcel}
        style={{ padding: 10, background: "black", color: "white", marginTop: 10 }}
      >
        Add Parcel
      </button>
    </div>
  );
}
