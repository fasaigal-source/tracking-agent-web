import { useEffect, useState } from "react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/router";

export default function TrackParcel() {
  const router = useRouter();
  const { id } = router.query;

  const [user, setUser] = useState<any>(null);
  const [parcel, setParcel] = useState<any>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
        if (id) loadParcel(id as string);
      }
    });

    return () => unsub();
  }, [id]);

  const loadParcel = async (parcelId: string) => {
    const ref = doc(db, "parcels", parcelId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      setParcel({ id: snap.id, ...snap.data() });
    }
  };

  if (!parcel) return <p>Loading parcel...</p>;

  return (
  <div style={{ padding: 40 }}>
    <h1>Tracking Details</h1>

    <p><strong>Tracking Number:</strong> {parcel.trackingNumber}</p>
    <p><strong>Carrier:</strong> {parcel.carrier}</p>
    <p><strong>Status:</strong> {parcel.status}</p>

    <p>
      <strong>Date Added:</strong>{" "}
      {parcel.createdAt
        ? new Date(parcel.createdAt).toLocaleString()
        : "Unknown"}
    </p>

    <p>
      <strong>Last Checked:</strong>{" "}
      {parcel.lastChecked
        ? new Date(parcel.lastChecked).toLocaleString()
        : "Never"}
    </p>

    <button
      onClick={() => router.push("/list-parcels")}
      style={{ marginTop: 20, padding: 10 }}
    >
      Back to Parcels
    </button>
  </div>
 );
}
