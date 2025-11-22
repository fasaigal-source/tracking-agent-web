import type { NextApiRequest, NextApiResponse } from "next";
import { db } from "@/lib/firebase"; 
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

// TEMPORARY mock Royal Mail API
async function mockRoyalMailAPI(trackingNumber: string) {
  return {
    status: "In Transit",
    lastEvent: "Item is on its way"
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const parcelsSnapshot = await getDocs(collection(db, "parcels"));
    const parcels = parcelsSnapshot.docs;

    for (const parcelDoc of parcels) {
      const parcel = parcelDoc.data();

      const tracking = await mockRoyalMailAPI(parcel.trackingNumber);

      await updateDoc(doc(db, "parcels", parcelDoc.id), {
        status: tracking.status,
        lastChecked: new Date().toISOString()
      });
    }

    res.status(200).json({ success: true, updated: parcels.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to auto-check parcels" });
  }
}
