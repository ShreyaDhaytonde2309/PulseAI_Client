import { API_BASE_URL } from "@/app/constants/config";
import type {
  DashboardSummary,
  FeedbackListFilters,
  FeedbackListResponse,
  PendingReviewAck,
} from "@/app/types";

export async function submitFeedback(
  reviewText: string
): Promise<PendingReviewAck> {
  const res = await fetch(`${API_BASE_URL}/feedback/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ review_text: reviewText }),
  });

  if (!res.ok) {
    throw new Error("Could not submit your query. Please try again.");
  }

  return res.json();
}

export async function getDashboardSummary(
  startDate?: string,
  endDate?: string
): Promise<DashboardSummary> {
  const params = new URLSearchParams();
  if (startDate) params.set("start_date", startDate);
  if (endDate) params.set("end_date", endDate);

  const res = await fetch(`${API_BASE_URL}/dashboard/summary?${params}`);

  if (!res.ok) {
    throw new Error("Could not load the dashboard summary.");
  }

  return res.json();
}

export async function getFeedbackList(
  filters: FeedbackListFilters = {}
): Promise<FeedbackListResponse> {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.sentiment) params.set("sentiment", filters.sentiment);
  if (filters.theme) params.set("theme", filters.theme);
  if (filters.search) params.set("search", filters.search);
  if (filters.startDate) params.set("start_date", filters.startDate);
  if (filters.endDate) params.set("end_date", filters.endDate);
  params.set("page", String(filters.page ?? 1));
  params.set("page_size", String(filters.pageSize ?? 20));

  const res = await fetch(`${API_BASE_URL}/feedback/?${params}`);

  if (!res.ok) {
    throw new Error("Could not load feedback.");
  }

  return res.json();
}
