export const SITE_NAME = "PulseAI";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL;

export const ROUTES = {
  home: "/",
  upload: "/upload",
  chatbot: "/chatbot",
  explorer: "/explorer",
} as const;

export const NAV_LINKS = [
  { label: "Dashboard", href: ROUTES.home },
  { label: "Feedback Explorer", href: ROUTES.explorer },
  { label: "Upload Query", href: ROUTES.upload },
  { label: "Chatbot", href: ROUTES.chatbot },
] as const;

export const MAX_REVIEW_LENGTH = 5000;
export const MAX_QUESTION_LENGTH = 1000;
