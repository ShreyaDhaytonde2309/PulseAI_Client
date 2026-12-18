import type { FeedbackCategory } from "@/app/types";

export const CATEGORIES: FeedbackCategory[] = [
  "Product Quality",
  "Delivery & Shipping",
  "Pricing & Value",
  "Customer Service",
  "Returns & Refunds",
  "Packaging",
  "Product Description Accuracy",
  "App/Website Experience",
  "Authenticity/Counterfeit Concerns",
  "General Praise/Complaint",
  "Unknown",
];

export const CATEGORY_BADGE_CLASSES: Record<FeedbackCategory, string> = {
  "Product Quality": "bg-blue-100 text-blue-700",
  "Delivery & Shipping": "bg-green-100 text-green-700",
  "Pricing & Value": "bg-amber-100 text-amber-700",
  "Customer Service": "bg-red-100 text-red-700",
  "Returns & Refunds": "bg-violet-100 text-violet-700",
  "Packaging": "bg-pink-100 text-pink-700",
  "Product Description Accuracy": "bg-cyan-100 text-cyan-700",
  "App/Website Experience": "bg-orange-100 text-orange-700",
  "Authenticity/Counterfeit Concerns": "bg-indigo-100 text-indigo-700",
  "General Praise/Complaint": "bg-lime-100 text-lime-700",
  "Unknown": "bg-slate-100 text-slate-700",
};

export const CATEGORY_DOT_CLASSES: Record<FeedbackCategory, string> = {
  "Product Quality": "bg-blue-500",
  "Delivery & Shipping": "bg-green-500",
  "Pricing & Value": "bg-amber-500",
  "Customer Service": "bg-red-500",
  "Returns & Refunds": "bg-violet-500",
  "Packaging": "bg-pink-500",
  "Product Description Accuracy": "bg-cyan-500",
  "App/Website Experience": "bg-orange-500",
  "Authenticity/Counterfeit Concerns": "bg-indigo-500",
  "General Praise/Complaint": "bg-lime-500",
  "Unknown": "bg-slate-500",
};
