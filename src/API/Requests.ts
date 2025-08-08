export const fetchRentalRequests = async () => {
  try {
    const res = await fetch("https://final-test-murex.vercel.app/api/rent/requests");
    if (!res.ok) throw new Error("Failed to fetch rental requests");
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching rental requests:", err);
    return [];
  }
};

export const approveRentalRequest = async (id: string, token: string) => {
  const res = await fetch(`https://final-test-murex.vercel.app/api/rent/approve/${id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  const data = await res.json(); 

  if (!res.ok) {
    console.error(data.error || "Unknown error");
    throw new Error(data.error || "Failed to approve request");
  }

  console.log(data.message || "Request approved successfully");
  return data; 
};


export const rejectRentalRequest = async (id: string, reason: string) => {
  const res = await fetch(`https://final-test-murex.vercel.app/rent/reject/${id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reason }), 
  });

  if (!res.ok) throw new Error("Failed to reject request");

  return await res.json(); 
};

