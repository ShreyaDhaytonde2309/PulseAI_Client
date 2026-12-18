"use client";

import { useState, type SyntheticEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Alert, Button, Card, Input, Spinner } from "@heroui/react";

import { askChatbot } from "@/app/api/chatbot";
import { MAX_QUESTION_LENGTH } from "@/app/constants/config";
import { GRADIENT_BUTTON_CLASSES } from "@/app/constants/ui";
import type { ChatMessage } from "@/app/types";

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");

  const chatbotMutation = useMutation({
    mutationFn: askChatbot,

    onSuccess(answer) {
        setMessages((prev) => [...prev,
          {id: crypto.randomUUID(),
            role: "assistant",
            content: answer,
          },
        ]);
    },
  });

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = question.trim();
    if(!trimmed || chatbotMutation.isPending) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");

    chatbotMutation.mutate(trimmed);
  }
  return (
    <div className="flex flex-1 flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-10">
        <h1 className="text-xl font-bold text-gray-900">Chatbot</h1>
        <p className="mt-1 text-sm text-gray-600">
          Ask a question about your customer feedback data.
        </p>

        <Card className="mt-6 flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-500">
              No messages yet — ask a question to get started.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm ${
                      message.role === "user"
                        ? "bg-indigo-700 text-white"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
            </div>
          )}
          {chatbotMutation.isPending && (
            <div className="flex justify-start">
              <div className="flex max-w-[80%] items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-500">
                <Spinner size="sm" />
                Thinking...
              </div>
            </div>
          )}
        </Card>

        {chatbotMutation.isError && (
          <Alert status="danger" className="mt-3">
            Something went wrong while getting a response. Please try again.
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <Input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask your question here..."
            maxLength={MAX_QUESTION_LENGTH}
            disabled={chatbotMutation.isPending}
            className="flex-1"
          />
          <Button
            type="submit"
            isDisabled={chatbotMutation.isPending || !question.trim()}
            className={GRADIENT_BUTTON_CLASSES}
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
}
