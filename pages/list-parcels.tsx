import { useEffect, useState } from "react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useRouter } from "next/router";

export default function ListParcels() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [parcels, setParcels] = useState<any[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
        await loadParcels(currentUser.uid);
      }
    });

    return () => unsub();
  }, []);

  const loadParcels = async (uid: string) => {
    const q = query(collection(db, "parcels"), where("userId", "==", uid));
    const snapshot = await getDocs(q);

    const items: any[] = [];
    snapshot.forEach((doc) => items.push({ id: doc.id, ...doc.data() }));

    setParcels(items);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Your Parcels</h1>

      <button
        onClick={() => router.push("/add-parcel")}
        style={{ padding: 10, marginBottom: 20 }}
      >
        Add More Parcels
      </button>

      {parcels.length === 0 && <p>No parcels yet.</p>}

      {parcels.map((p) => (
        <div
          key={p.id}
          onClick={() => router.push(`/track-parcel?id=${p.id}`)}
          style={{
            padding: 15,
            border: "1px solid #ccc",
            marginBottom: 15,
            cursor: "pointer",
            borderRadius: "6px",
          }}
        >
          <strong>{p.trackingNumber}</strong> — {p.carrier}
          <br />
          Status: {p.status}
          <br />
          Date Added:{" "}
          {p.createdAt ? new Date(p.createdAt).toLocaleString() : "Unknown"}
          <br />
          Last Checked:{" "}
          {p.lastChecked ? new Date(p.lastChecked).toLocaleString() : "Never"}
        </div>
      ))}
    </div>
  );
}
