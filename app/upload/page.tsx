"use client";

import { useState, type SyntheticEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Alert, Button, Card, Label, TextArea, TextField, toast } from "@heroui/react";

import { submitFeedback } from "@/app/api/feedback";
import { MAX_REVIEW_LENGTH } from "@/app/constants/config";
import { GRADIENT_BUTTON_CLASSES } from "@/app/constants/ui";

export default function UploadQueryPage() {
  const [query, setQuery] = useState("");

  const submitMutation = useMutation({
    mutationFn: submitFeedback,

    onSuccess() {
      setQuery("");

      toast.success("Review sent successfully", { timeout: 4000 });
    },
  });

  function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || submitMutation.isPending) return;
      
    submitMutation.mutate(trimmed);
  }

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="mx-auto w-full max-w-2xl px-4 py-10">
        <h1 className="text-xl font-bold text-gray-900">Upload Query</h1>
        <p className="mt-1 text-sm text-gray-600">
          Enter a customer review or feedback query to get it classified.
        </p>

        <Card className="mt-6">
          <form onSubmit={handleSubmit}>
            <TextField
              value={query}
              onChange={setQuery}
              isDisabled={submitMutation.isPending}
              isRequired
            >
              <Label className="text-sm font-bold text-gray-700">Query</Label>
              <TextArea
                placeholder="e.g. The packaging was damaged and the product arrived late..."
                rows={6}
                maxLength={MAX_REVIEW_LENGTH}
                className="mt-2 w-full resize-none"
              />
            </TextField>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              isDisabled={submitMutation.isPending || !query.trim()}
              className={`mt-4 ${GRADIENT_BUTTON_CLASSES}`}
            >
              {submitMutation.isPending ? "Submitting..." : "Submit Query"}
            </Button>
          </form>
        </Card>

        {submitMutation.isError && (
          <Alert status="danger" className="mt-4">
              Something went wrong while submitting your query.
              Please try again.
          </Alert>
        )}
      </div>
    </div>
  );
}
