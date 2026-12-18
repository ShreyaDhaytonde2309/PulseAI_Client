"use client";

import "@/app/lib/chartjs-setup";
import { Bar } from "react-chartjs-2";

import { BAR_PALETTE, CHART_GRID_COLOR, CHART_TICK_COLOR } from "@/app/constants/chart";

type BarChartProps = {
  labels: string[];
  values: number[];
  orientation?: "horizontal" | "vertical";
};

export default function BarChart({ labels, values, orientation = "horizontal" }: BarChartProps) {
  const isVertical = orientation === "vertical";
  const valueAxis = { beginAtZero: true, ticks: { color: CHART_TICK_COLOR, precision: 0 }, grid: { color: CHART_GRID_COLOR } };
  const labelAxis = {
    ticks: { color: CHART_TICK_COLOR, maxRotation: isVertical ? 45 : 0, minRotation: isVertical ? 45 : 0 },
    grid: { display: false },
  };

  return (
    <Bar
      data={{
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: labels.map((_, i) => BAR_PALETTE[i % BAR_PALETTE.length]),
            borderRadius: 4,
            barPercentage: 0.6,
            categoryPercentage: 0.8,
          },
        ],
      }}
      options={{
        indexAxis: isVertical ? "x" : "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: isVertical ? { x: labelAxis, y: valueAxis } : { x: valueAxis, y: labelAxis },
      }}
    />
  );
}
