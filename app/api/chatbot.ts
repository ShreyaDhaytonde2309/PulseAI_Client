import { API_BASE_URL } from "@/app/constants/config";

export async function askChatbot(question: string): Promise<string> {
  const res = await fetch(`${API_BASE_URL}/chatbot/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });

  if (!res.ok) {
    throw new Error("Could not get a response. Please try again.");
  }

  return res.text();
}
