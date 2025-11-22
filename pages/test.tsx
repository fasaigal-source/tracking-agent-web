import { db } from "../lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useState } from "react";

export default function TestPage() {
  const [parcels, setParcels] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const fetchParcels = async () => {
    console.log("Button clicked — function is running.");
    setMessage("Fetching... check console.");

    try {
      const snap = await getDocs(collection(db, "parcels"));
      console.log("Snapshot:", snap);

      const docs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log("Docs:", docs);

      setParcels(docs);
      setMessage("Fetched!");
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error — check console");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Firebase Test Page</h1>
      <button onClick={fetchParcels}>Fetch Parcels</button>

      <p>{message}</p>

      <pre>{JSON.stringify(parcels, null, 2)}</pre>
    </div>
  );
}
