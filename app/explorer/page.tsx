"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Chip, ListBox, ListBoxItem, Modal, Pagination, Select, Table, useOverlayState } from "@heroui/react";

import { getFeedbackList } from "@/app/api/feedback";
import { CATEGORIES,
  CATEGORY_BADGE_CLASSES,
  CATEGORY_DOT_CLASSES
} from "@/app/constants/categories";
import {
  SENTIMENT_CHIP_COLOR,
  SENTIMENT_CHIP_TEXT_CLASSES,
  SENTIMENT_TEXT_CLASSES,
  SENTIMENTS,
} from "@/app/constants/sentiments";
import {
  ACTIVE_FILTER_TRIGGER_CLASSES,
  GRADIENT_BUTTON_CLASSES,
  IDLE_FILTER_TRIGGER_CLASSES,
  LIST_ITEM_CLASSES,
} from "@/app/constants/ui";
import type { FeedbackCategory, FeedbackResult, Sentiment } from "@/app/types";

const PAGE_SIZE = 20;
const PAGINATION_SIBLING_COUNT = 1;

type PageEntry = number | "ellipsis-start" | "ellipsis-end";

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function getPageNumbers(current: number, total: number): PageEntry[] {
  const totalNumbers = PAGINATION_SIBLING_COUNT * 2 + 5;
  if (total <= totalNumbers) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(current - PAGINATION_SIBLING_COUNT, 2);
  const rightSibling = Math.min(current + PAGINATION_SIBLING_COUNT, total - 1);
  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < total - 1;

  const pages: PageEntry[] = [1];
  if (showLeftEllipsis) pages.push("ellipsis-start");
  for (let p = leftSibling; p <= rightSibling; p++) pages.push(p);
  if (showRightEllipsis) pages.push("ellipsis-end");
  pages.push(total);

  return pages;
}

export default function ExplorerPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sentiment, setSentiment] = useState("");
  const [page, setPage] = useState(1);
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackResult | null>(null);
  const feedbackModal = useOverlayState();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [search]);

  const {
    data,
    isLoading, 
    isFetching, 
    isError,
  } = useQuery({
    queryKey: [
      "feedback",
      debouncedSearch,
      category,
      sentiment,
      page,
    ],

    queryFn: () => 
      getFeedbackList({
        search: debouncedSearch || undefined,
        category: (category || undefined) as FeedbackCategory | undefined,
        sentiment: (sentiment || undefined) as Sentiment | undefined,
        page,
        pageSize: PAGE_SIZE,
      }),
  });

  const rows = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.total_pages ?? 0;

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
  }

  function handleCategoryChange(key: React.Key | null) {
    setCategory(String(key ?? ""));
    setPage(1);
  }

  function handleSentimentChange(key: React.Key | null) {
    setSentiment(String(key ?? ""));
    setPage(1);
  }

  function handlePageChange(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;
    setPage(nextPage);
  }

  function handleViewFeedback(row: FeedbackResult) {
    setSelectedFeedback(row);
    feedbackModal.open();
  }

  if(isError){
    return(
      <div className="flex flex-1 items-center justify-center">
        <p className="text-red-600">
          Failed to load feedback.
        </p>
      </div>
    );
  }
  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <h1 className="text-xl font-bold text-gray-900">Feedback explorer</h1>
        <p className="mt-1 text-sm text-gray-600">{total} feedback entries
          {isFetching && !isLoading && (
            <span className="ml-2 text-xs text-gray-500">
              Updating...
            </span>
          )}
        </p>

        <div className="mt-6 flex flex-wrap gap-4 rounded-xl border border-gray-300 bg-white p-4">
          <input
            aria-label="Search feedback"
            type="text"
            className="min-w-[240px] flex-1 rounded-lg border border-gray-400 bg-white p-2.5 text-sm text-gray-900 outline-none focus:border-gray-800"
            placeholder="Search feedback..."
            value={search}
            onChange={handleSearchChange}
          />

          <Select
            selectedKey={category}
            onSelectionChange={handleCategoryChange}
            placeholder="All categories"
          >
            <Select.Trigger
              className={`rounded-lg border px-3 ${category ? ACTIVE_FILTER_TRIGGER_CLASSES : IDLE_FILTER_TRIGGER_CLASSES}`}
            >
              <Select.Value>{category || "All categories"}</Select.Value>
            </Select.Trigger>

            <Select.Popover>
              <ListBox>
                <ListBoxItem id="" className={LIST_ITEM_CLASSES}>
                  All categories
                </ListBoxItem>

                {CATEGORIES.map((c) => (
                  <ListBoxItem key={c} id={c} className={LIST_ITEM_CLASSES}>
                    <span className={`mr-2 inline-block h-2 w-2 rounded-full ${CATEGORY_DOT_CLASSES[c]}`} />
                    {c}
                  </ListBoxItem>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>

          <Select
            selectedKey={sentiment}
            onSelectionChange={handleSentimentChange}
            placeholder="All sentiment"
          >
            <Select.Trigger
              className={`rounded-lg border px-3 ${sentiment ? ACTIVE_FILTER_TRIGGER_CLASSES : IDLE_FILTER_TRIGGER_CLASSES}`}
            >
              <Select.Value>{sentiment ? capitalize(sentiment) : "All sentiment"}</Select.Value>
            </Select.Trigger>

            <Select.Popover>
              <ListBox>
                <ListBoxItem id="" className={LIST_ITEM_CLASSES}>
                  All sentiment
                </ListBoxItem>

                {SENTIMENTS.map((s) => (
                  <ListBoxItem key={s} id={s} className={LIST_ITEM_CLASSES}>
                    <span className={SENTIMENT_TEXT_CLASSES[s]}>{capitalize(s)}</span>
                  </ListBoxItem>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        </div>

        <div className="mt-6 rounded-xl border border-gray-300 bg-white p-4">
          {isLoading ? (
            <p className="py-4 text-center text-sm text-gray-500">Loading feedback...</p>
          ) : (
            <Table>
              <Table.ScrollContainer className="max-h-[500px] overflow-y-auto rounded-t-xl">
                <Table.Content aria-label="Feedback">
                  <Table.Header className="sticky top-0 z-10 rounded-t-xl bg-gray-100">
                    <Table.Column isRowHeader className="text-gray-900">Feedback</Table.Column>
                    <Table.Column className="text-gray-900">Category</Table.Column>
                    <Table.Column className="text-gray-900">Theme</Table.Column>
                    <Table.Column className="text-gray-900">Sentiment</Table.Column>
                  </Table.Header>
                  <Table.Body>
                    {rows.map((row) => (
                      <Table.Row key={row.id}>
                        <Table.Cell className="max-w-md text-gray-900">
                          <button
                            type="button"
                            onClick={() => handleViewFeedback(row)}
                            className="block w-full truncate text-left hover:underline"
                            title="Click to view full feedback"
                          >
                            {row.review_text}
                          </button>
                        </Table.Cell>
                        <Table.Cell className="max-w-[160px]">
                          <span
                            className={`inline-block max-w-full truncate whitespace-nowrap align-middle rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_BADGE_CLASSES[row.feedback_category]}`}
                            title={row.feedback_category}
                          >
                            {row.feedback_category}
                          </span>
                        </Table.Cell>
                        <Table.Cell className="text-gray-700">{row.theme ?? "-"}</Table.Cell>
                        <Table.Cell>
                          <Chip
                            color={SENTIMENT_CHIP_COLOR[row.sentiment]}
                            className={SENTIMENT_CHIP_TEXT_CLASSES[row.sentiment]}
                          >
                            {capitalize(row.sentiment)}
                          </Chip>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
            </Table>
          )}

          {!isLoading && totalPages > 1 && (
            <Pagination className="mt-4 flex items-center justify-between">
              <Pagination.Summary className="text-sm text-gray-600">
                Page {page} of {totalPages}
              </Pagination.Summary>
              <Pagination.Content className="flex items-center gap-2">
                <Pagination.Item>
                  <Pagination.Previous
                    onPress={() => handlePageChange(page - 1)}
                    isDisabled={page <= 1}
                    className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
                  >
                    Previous
                  </Pagination.Previous>
                </Pagination.Item>

                {getPageNumbers(page, totalPages).map((entry) =>
                  entry === "ellipsis-start" || entry === "ellipsis-end" ? (
                    <Pagination.Item key={entry}>
                      <Pagination.Ellipsis className="px-1 text-sm text-gray-500" />
                    </Pagination.Item>
                  ) : (
                    <Pagination.Item key={entry}>
                      <Pagination.Link
                        isActive={entry === page}
                        onPress={() => handlePageChange(entry)}
                        className={
                          entry === page
                            ? `rounded-lg px-3 py-1.5 text-sm ${GRADIENT_BUTTON_CLASSES}`
                            : "rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900"
                        }
                      >
                        {entry}
                      </Pagination.Link>
                    </Pagination.Item>
                  )
                )}

                <Pagination.Item>
                  <Pagination.Next
                    onPress={() => handlePageChange(page + 1)}
                    isDisabled={page >= totalPages}
                    className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
                  >
                    Next
                  </Pagination.Next>
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          )}
        </div>
      </div>

      <Modal.Root state={feedbackModal}>
        <Modal.Backdrop>
          <Modal.Container size="lg">
            <Modal.Dialog>
              <Modal.Header>
                <Modal.Heading className="text-gray-700">Feedback</Modal.Heading>
                <Modal.CloseTrigger />
              </Modal.Header>
              <Modal.Body>
                {selectedFeedback && (
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block max-w-full truncate whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_BADGE_CLASSES[selectedFeedback.feedback_category]}`}
                    >
                      {selectedFeedback.feedback_category}
                    </span>
                    <Chip
                      color={SENTIMENT_CHIP_COLOR[selectedFeedback.sentiment]}
                      className={SENTIMENT_CHIP_TEXT_CLASSES[selectedFeedback.sentiment]}
                    >
                      {capitalize(selectedFeedback.sentiment)}
                    </Chip>
                    {selectedFeedback.theme && (
                      <span className="text-xs text-gray-500">{selectedFeedback.theme}</span>
                    )}
                  </div>
                )}
                <p className="whitespace-pre-wrap text-sm text-gray-900">
                  {selectedFeedback?.review_text}
                </p>
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal.Root>
    </div>
  );
}
