"use client"

import * as React from "react"
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { cn } from "@/lib/utils"

export interface LineChartData {
  [key: string]: any
}

export interface LineChartProps {
  data: LineChartData[]
  categories: string[]
  index: string
  colors?: string[]
  curveType?: "monotone" | "linear" | "step" | "stepBefore" | "stepAfter"
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  showGridLine?: boolean
  xFormatter?: (value: any) => string
  yFormatter?: (value: any) => string
  className?: string
}

export function LineChart({
  data,
  categories,
  index,
  colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7300", "#00ff00"],
  curveType = "monotone",
  showXAxis = true,
  showYAxis = true,
  showTooltip = true,
  showLegend = false,
  showGridLine = true,
  xFormatter,
  yFormatter,
  className
}: LineChartProps) {
  return (
    <div className={cn("w-full h-[400px]", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
            <Line
              key={category}
              type={curveType}
              dataKey={category}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  )
}
