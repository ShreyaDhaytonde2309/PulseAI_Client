"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  Button,
  Card,
  Input,
  Label,
  Spinner,
  TextField,
} from "@heroui/react";

import { getDashboardSummary } from "@/app/api/feedback";
import BarChart from "@/app/components/BarChart";
import SentimentDoughnut from "@/app/components/SentimentDoughnut";
import {
  GRADIENT_BUTTON_CLASSES,
  OUTLINE_BUTTON_CLASSES,
  STAT_CARD_COLORS,
} from "@/app/constants/ui";

const todayStr = new Date().toISOString().slice(0, 10);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function validateDateRange(start: string, end: string): string | null {
  if (!start && !end) return null;
  if (!start || !end) return "Please select both a start and end date.";
  if (!ISO_DATE_RE.test(start) || !ISO_DATE_RE.test(end)) {
    return "Please enter valid dates (YYYY-MM-DD).";
  }
  if (start > todayStr || end > todayStr) {
    return "Dates can't be in the future.";
  }
  if (start > end) {
    return "Start date can't be after end date.";
  }
  return null;
}

export default function Home() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dateError, setDateError] = useState<string | null>(null);

  const [appliedStartDate, setAppliedStartDate] = useState("");
  const [appliedEndDate, setAppliedEndDate] = useState("");

  const {
    data: summary,
    isLoading,
    isFetching,
    isError,
  } = useQuery({
    queryKey: [
      "dashboard-summary",
      appliedStartDate,
      appliedEndDate,
    ],

    queryFn: () =>
      getDashboardSummary(
        appliedStartDate || undefined,
        appliedEndDate || undefined
      ),
    placeholderData: keepPreviousData,
  });

  function handleDateBlur() {
    setDateError(validateDateRange(startDate, endDate));
  }

  function applyDateRange() {
    const error = validateDateRange(startDate, endDate);

    if (error) {
      setDateError(error);
      return;
    }

    setDateError(null);

    const isSameRange =
      startDate === appliedStartDate && endDate === appliedEndDate;

    if (isSameRange) return;

    setAppliedStartDate(startDate);
    setAppliedEndDate(endDate);
  }

  function resetDateRange() {
    setStartDate("");
    setEndDate("");
    setDateError(null);
    setAppliedStartDate("");
    setAppliedEndDate("");
  }

  if (isError) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-red-600">
          Failed to load dashboard.
        </p>
      </div>
    );
  }

  const categoryEntries = Object.entries(
    summary?.category_distribution ?? {}
  );

  const topCategory =
    categoryEntries.sort((a, b) => b[1] - a[1])[0]?.[0] ?? "-";

  const topTheme =
    summary?.top_themes[0]?.theme ?? "-";

  const total =
    summary?.total_feedback ?? 0;

  const percentOf = (count: number) =>
    total ? Math.round((count / total) * 100) : 0;

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <h1 className="text-xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-gray-600">
          KPIs, distributions, and the executive summary.
          {isFetching && !isLoading && (
            <span className="ml-2 text-xs text-gray-500">
              Updating...
            </span>
          )}
        </p>

        <Card className="mt-6 flex-row flex-wrap items-end gap-4">
          <TextField
            value={startDate}
            onChange={(value) => {
              setStartDate(value);
              setDateError(null);
            }}
            onBlur={handleDateBlur}
          >
            <Label className="text-sm font-bold text-gray-700">
              Start date
            </Label>

            <Input
              type="date"
              lang="en-GB"
              max={endDate || todayStr}
              className="mt-1"
            />
          </TextField>

          <TextField
            value={endDate}
            onChange={(value) => {
              setEndDate(value);
              setDateError(null);
            }}
            onBlur={handleDateBlur}
          >
            <Label className="text-sm font-bold text-gray-700">
              End date
            </Label>

            <Input
              type="date"
              lang="en-GB"
              min={startDate || undefined}
              max={todayStr}
              className="mt-1"
            />
          </TextField>

          <Button
            variant="primary"
            onPress={applyDateRange}
            className={GRADIENT_BUTTON_CLASSES}
            isDisabled={isFetching}
          >
            Apply
          </Button>

          <Button
            variant="outline"
            onPress={resetDateRange}
            className={OUTLINE_BUTTON_CLASSES}
            isDisabled={isFetching}
          >
            Reset
          </Button>

          {dateError && (
            <p className="w-full text-sm font-medium text-red-600">
              {dateError}
            </p>
          )}
        </Card>

        {isLoading || !summary ? (
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
            <Spinner size="sm" />
            Loading dashboard...
          </div>
        ) : (
          <>
            <Card className="mt-6">
              <Card.Header>
                <Card.Title className="text-gray-900">
                  Overview
                </Card.Title>

                <Card.Description>
                  Sentiment distribution and key metrics
                </Card.Description>
              </Card.Header>

              <Card.Content>
                <div className="flex flex-col items-stretch gap-4 lg:flex-row">
                  <div className="mx-auto h-72 w-72 shrink-0 lg:mx-0">
                    <SentimentDoughnut
                      distribution={
                        summary.sentiment_distribution
                      }
                    />
                  </div>

                  <div className="flex flex-1 items-stretch gap-4">
                    <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-4">
                      <StatCard
                        label="Total Feedback"
                        value={total}
                        color={STAT_CARD_COLORS.total}
                      />

                      <StatCard
                        label="Positive"
                        value={`${percentOf(
                          summary.sentiment_distribution
                            .positive
                        )}%`}
                        color={STAT_CARD_COLORS.positive}
                      />

                      <StatCard
                        label="Negative"
                        value={`${percentOf(
                          summary.sentiment_distribution
                            .negative
                        )}%`}
                        color={STAT_CARD_COLORS.negative}
                      />

                      <StatCard
                        label="Neutral"
                        value={`${percentOf(
                          summary.sentiment_distribution
                            .neutral
                        )}%`}
                        color={STAT_CARD_COLORS.neutral}
                      />

                    </div>

                    <div className="w-px shrink-0 bg-gray-300" />

                    <div className="grid flex-1 grid-cols-2 gap-4 self-start">
                      <StatCard
                        label="Top Category"
                        value={topCategory}
                        color={STAT_CARD_COLORS.category}
                      />

                      <StatCard
                        label="Top Theme"
                        value={topTheme}
                        color={STAT_CARD_COLORS.theme}
                      />
                    </div>
                  </div>
                </div>
              </Card.Content>
            </Card>
              <Card className="mt-6">
              <Card.Header>
                <Card.Title className="text-gray-900">
                  Executive summary
                </Card.Title>
              </Card.Header>

              <Card.Content>
                {summary.insight_error ? (
                  <p className="text-sm leading-relaxed text-red-600">
                    {summary.insight_error}
                  </p>
                ) : (
                  <p className="text-sm leading-relaxed text-gray-700">
                    {summary.insight}
                  </p>
                )}
              </Card.Content>
            </Card>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card>
                <Card.Header>
                  <Card.Title className="text-gray-900">
                    Category distribution
                  </Card.Title>

                  <Card.Description>
                    Primary category, by feedback count
                  </Card.Description>
                </Card.Header>

                <Card.Content>
                  <div className="mt-2 h-80">
                    <BarChart
                      labels={categoryEntries.map(
                        ([category]) => category
                      )}
                      values={categoryEntries.map(
                        ([, count]) => count
                      )}
                    />
                  </div>
                </Card.Content>
              </Card>

              <Card>
                <Card.Header>
                  <Card.Title className="text-gray-900">
                    Top recurring themes
                  </Card.Title>

                  <Card.Description>
                    Most common themes across feedback
                  </Card.Description>
                </Card.Header>

                <Card.Content>
                  <div className="mt-2 h-80">
                    <BarChart
                      labels={summary.top_themes.map(
                        (theme) => theme.theme
                      )}
                      values={summary.top_themes.map(
                        (theme) => theme.count
                      )}
                      orientation="vertical"
                    />
                  </div>
                </Card.Content>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <Card className="flex h-full flex-col justify-center">
      <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
        {label}
      </p>

      <p className={`mt-1 text-xl font-bold ${color}`}>
        {value}
      </p>
    </Card>
  );
}