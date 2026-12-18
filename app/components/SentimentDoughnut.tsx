"use client";

import "@/app/lib/chartjs-setup";
import { Doughnut } from "react-chartjs-2";

import { CHART_LEGEND_TEXT_COLOR } from "@/app/constants/chart";
import { SENTIMENT_HEX_COLOR } from "@/app/constants/sentiments";
import type { Sentiment } from "@/app/types";

type SentimentDoughnutProps = {
  distribution: Record<Sentiment, number>;
};

export default function SentimentDoughnut({ distribution }: SentimentDoughnutProps) {
  const entries = Object.entries(distribution).filter(([, count]) => count > 0) as [
    Sentiment,
    number,
  ][];

  return (
    <Doughnut
      data={{
        labels: entries.map(([sentiment]) => sentiment[0].toUpperCase() + sentiment.slice(1)),
        datasets: [
          {
            data: entries.map(([, count]) => count),
            backgroundColor: entries.map(([sentiment]) => SENTIMENT_HEX_COLOR[sentiment]),
            borderWidth: 2,
            borderColor: "#ffffff",
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { color: CHART_LEGEND_TEXT_COLOR } },
        },
      }}
    />
  );
}
