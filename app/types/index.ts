export type FeedbackCategory =
  | "Product Quality"
  | "Delivery & Shipping"
  | "Pricing & Value"
  | "Customer Service"
  | "Returns & Refunds"
  | "Packaging"
  | "Product Description Accuracy"
  | "App/Website Experience"
  | "Authenticity/Counterfeit Concerns"
  | "General Praise/Complaint"
  | "Unknown";

export type Sentiment = "positive" | "negative" | "neutral" | "unknown";

export type FeedbackResult = {
  id?: number;
  created_at?: string;
  review_text: string;
  feedback_category: FeedbackCategory;
  sentiment: Sentiment;
  theme?: string;
};

export type PendingReviewAck = {
  status: string;
  id: number;
};

export type ThemeCount = {
  theme: string;
  count: number;
};

export type DashboardSummary = {
  start_date: string | null;
  end_date: string | null;
  total_feedback: number;
  sentiment_distribution: Record<Sentiment, number>;
  category_distribution: Record<string, number>;
  top_themes: ThemeCount[];
  insight: string | null;
  insight_error: string | null;
};

export type FeedbackListFilters = {
  category?: FeedbackCategory;
  sentiment?: Sentiment;
  theme?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
};

export type FeedbackListResponse = {
  items: FeedbackResult[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
};

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};
