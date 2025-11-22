import { NextApiRequest, NextApiResponse } from "next";
import { db } from "../../lib/firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";

// MOCK function: simulate checking a carrier
async function fetchCarrierStatus(trackingNumber: string, carrier: string) {
  await new Promise((res) => setTimeout(res, 200)); // simulate delay
  const statuses = ["In Transit", "Delivered", "Delayed", "Issue"];
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
  return randomStatus;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const snapshot = await getDocs(collection(db, "parcels"));
    const updates: any[] = [];

    for (const docSnap of snapshot.docs) {
      const parcel = docSnap.data();
      const id = docSnap.id;

      // Call the mock carrier API
      const newStatus = await fetchCarrierStatus(parcel.trackingNumber, parcel.carrier);

      // Update Firestore
      await updateDoc(doc(db, "parcels", id), {
        status: newStatus,
        lastChecked: Date.now(),
      });

      updates.push({ id, trackingNumber: parcel.trackingNumber, newStatus });
    }

    res.status(200).json({ success: true, updates });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error });
  }
}
