import db from "../lib/coco";

// --- Types ---
export interface Product {
  id?: string;
  $id?: string;
  model: string;
  price: string;
  range: string;
  power: string;
  imageUrl: string;
  imagePreview?: string;
  status: "In Stock" | "Sold" | "Backorder";
  carCondition: "New" | "Used";
  userId: string;
  createdAt?: string;
}

export interface CartItem {
  index?: number;
  id: string; // Database ID ($id)
  quantity: number;
  // Snapshot data for UI (optional, helpful for optimistic UI)
  model?: string;
  price?: string;
  img?: string;
}

// --- Constants ---
const COLLECTION = {
  INVENTORY: "cart", // Using 'cart' as the inventory collection name based on legacy system
  USERS: "users"
};

// --- Service ---
export const api = {
  inventory: {
    // Fetch all vehicles (for Shop)
    getAll: async () => {
      try {
        const docs = await db.listDocuments(COLLECTION.INVENTORY);
        return docs.map(normalizeDoc);
      } catch (error) {
        console.error("API Error: Fetching inventory failed", error);
        throw error;
      }
    },

    // Fetch vehicles for a specific seller (for Dashboard)
    getBySeller: async (userId: string) => {
      try {
        const docs = await db.listDocuments(COLLECTION.INVENTORY, {
          filters: { userId }
        });
        return docs.map(normalizeDoc);
      } catch (error) {
        console.error("API Error: Fetching seller inventory failed", error);
        throw error;
      }
    },

    // Create a new listing
    create: async (data: Omit<Product, "id" | "$id" | "createdAt">) => {
      try {
        const doc = await db.createDocument(COLLECTION.INVENTORY, data);
        return normalizeDoc(doc);
      } catch (error) {
        console.error("API Error: Creating product failed", error);
        throw error;
      }
    },

    // Delete a listing
    delete: async (id: string) => {
      try {
        await db.deleteDocument(COLLECTION.INVENTORY, id);
        return true;
      } catch (error) {
        console.error("API Error: Deleting product failed", error);
        throw error;
      }
    }
  },

  auth: {
    getCurrentUser: async () => {
      try {
        return await db.auth.getCurrentUser();
      } catch (error) {
        return null; // Return null instead of throwing
      }
    },
    signIn: async (email: string, password: string) => {
      return await db.auth.login({ email, password });
    },
    signUp: async (email: string, password: string, data: any) => {
      // Signup requires { email, password, data }
      return await db.auth.register({ email, password, data });
    },
    signOut: async () => {
      return await db.auth.logout();
    }
  },
  
  cart: {
    // Get fresh product details for a list of IDs
    getDetails: async (ids: string[]) => {
      // Fetch all for now, optimized later
       const docs = await db.listDocuments(COLLECTION.INVENTORY);
       return docs.map(normalizeDoc).filter(p => ids.includes(p.id!) || ids.includes(p.$id!));
    }
  }
};

// --- Helpers ---
// Normalize Cocobase documents to ensure consistent ID structure
function normalizeDoc(doc: any): Product {
  return {
    ...doc,
    id: doc.$id || doc.id,
    $id: doc.$id || doc.id,
    // Ensure all fields exist
    model: doc.model || doc.data?.model || "Unknown Model",
    price: doc.price || doc.data?.price || "0",
    imageUrl: doc.imageUrl || doc.imagePreview || doc.data?.imageUrl || "",
    carCondition: doc.carCondition || doc.data?.carCondition || "Used",
  };
}
