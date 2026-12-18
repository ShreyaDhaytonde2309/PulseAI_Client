import type { Sentiment } from "@/app/types";

export const SENTIMENTS: Sentiment[] = ["positive", "negative", "neutral", "unknown"];

export const SENTIMENT_CHIP_COLOR: Record<Sentiment, "success" | "danger" | "default"> = {
  positive: "success",
  negative: "danger",
  neutral: "default",
  unknown: "default",
};

export const SENTIMENT_TEXT_CLASSES: Record<Sentiment, string> = {
  positive: "text-green-900",
  negative: "text-red-900",
  neutral: "text-gray-700",
  unknown: "text-gray-500",
};

export const SENTIMENT_CHIP_TEXT_CLASSES: Partial<Record<Sentiment, string>> = {
  positive: "!text-green-900",
  negative: "!text-red-900",
};

export const SENTIMENT_HEX_COLOR: Record<Sentiment, string> = {
  positive: "#0ca30c",
  negative: "#d03b3b",
  neutral: "#898781",
  unknown: "#c3c2b7",
};
