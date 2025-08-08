import { Users } from "@/data/dummyData";
export const AllUsers = async () => {
  try {
    const res = await fetch("https://final-test-murex.vercel.app/api/users/all");
    if (!res.ok) throw new Error("Failed to fetch users");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching users:", err);
    return [];
  }
};

export const addUser = async (user: Partial<Users>): Promise<Users> => {
  const res = await fetch("https://final-test-murex.vercel.app/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error("Failed to add user");
  return res.json();
};

export const updateUser = async (id: string, user: Partial<Users>): Promise<Users> => {
  const res = await fetch(`https://final-test-murex.vercel.app/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
};

export const deleteUser = async (id: string): Promise<void> => {
  const res = await fetch(`https://final-test-murex.vercel.app/api/users/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) 
    throw new Error("Failed to delete userrrrr");
};

export const uploadUsersExcel = async (file: File): Promise<{ message: string }> => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("https://final-test-murex.vercel.app/api/upload-users", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload failed");
  return res.json();
};

export const deleteAll = async (): Promise<{ message: string }> => {
  const res = await fetch("https://final-test-murex.vercel.app/api/deleteAll", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Failed to delete all tools");
  }

  return await res.json();
};