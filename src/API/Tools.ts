import { Equipment } from "@/data/dummyData";

export const fetchAllTools = async () => {
  try {
    const res = await fetch("https://final-test-murex.vercel.app/api/allTools");
    if (!res.ok) throw new Error("Failed to fetch tools");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching tools:", err);
    return []; 
  }
};

export const addTool = async (data: Partial<Equipment>, token: string): Promise<Equipment | null> => {
  try {
    const res = await fetch("https://final-test-murex.vercel.app/api/addTool", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to add tool");
    return await res.json();
  } catch (err) {
    console.error("Error adding tool:", err);
    return null;
  }
};

export const deleteAllTools = async (): Promise<{ message: string }> => {
  const res = await fetch("https://final-test-murex.vercel.app/api/delete-all", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.message || "Failed to delete all tools");
  }

  return await res.json();
};


export const uploadToolsExcel = async (file: File): Promise<{ message: string }> => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("https://final-test-murex.vercel.app/api/upload-excel", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload failed");

  return await res.json();
};