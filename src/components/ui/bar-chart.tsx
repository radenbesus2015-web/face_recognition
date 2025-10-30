"use client"

import * as React from "react"
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { cn } from "@/lib/utils"

export interface BarChartData {
  [key: string]: any
}

export interface BarChartProps {
  data: BarChartData[]
  categories: string[]
  index: string
  colors?: string[]
  type?: "grouped" | "stacked"
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  showGridLine?: boolean
  xFormatter?: (value: any) => string
  yFormatter?: (value: any) => string
  className?: string
}

export function BarChart({
  data,
  categories,
  index,
  colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7300", "#00ff00"],
  type = "grouped",
  showXAxis = true,
  showYAxis = true,
  showTooltip = true,
  showLegend = false,
  showGridLine = true,
  xFormatter,
  yFormatter,
  className
}: BarChartProps) {
  return (
    <div className={cn("w-full h-[400px]", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          {showGridLine && <CartesianGrid strokeDasharray="3 3" />}
          {showXAxis && (
            <XAxis 
              dataKey={index}
              tickFormatter={xFormatter}
              tick={{ fontSize: 12 }}
            />
          )}
          {showYAxis && (
            <YAxis 
              tickFormatter={yFormatter}
              tick={{ fontSize: 12 }}
            />
          )}
          {showTooltip && (
            <Tooltip 
              contentStyle={{
                backgroundColor: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
              }}
            />
          )}
          {categories.map((category, index) => (
            <Bar
              key={category}
              dataKey={category}
              fill={colors[index % colors.length]}
              stackId={type === "stacked" ? "stack" : undefined}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}
