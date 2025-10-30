import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export interface ChartData {
  name: string
  color: string
  value: any
}

export interface ChartTooltipProps {
  title?: string
  data: ChartData[]
}

export function ChartTooltip({ title, data }: ChartTooltipProps) {
  return (
    <Card className="text-sm">
      {title && (
        <CardHeader className="p-3 border-b">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent className="p-3 min-w-[180px] flex flex-col gap-1">
        {data.map((item, key) => (
          <div key={key} className="flex justify-between">
            <div className="flex items-center">
              <span className="w-2.5 h-2.5 mr-2">
                <svg width="100%" height="100%" viewBox="0 0 30 30">
                  <path
                    d="M 15 15 m -14, 0 a 14,14 0 1,1 28,0 a 14,14 0 1,1 -28,0"
                    stroke={item.color}
                    fill={item.color}
                    strokeWidth="1"
                  />
                </svg>
              </span>
              <span>{item.name}</span>
            </div>
            <span className="font-semibold ml-4">{item.value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function ChartLegend({ data }: { data: ChartData[] }) {
  return (
    <div className="flex flex-wrap gap-4">
      {data.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm">{item.name}</span>
        </div>
      ))}
    </div>
  )
}

export function defaultColors(count: number = 3) {
  const quotient = Math.floor(count / 2)
  const remainder = count % 2

  const primaryCount = quotient + remainder
  const secondaryCount = quotient
  return [
    ...Array.from(new Array(primaryCount).keys()).map(i => 
      `hsl(var(--vis-primary-color) / ${1 - (1 / primaryCount) * i})`
    ),
    ...Array.from(new Array(secondaryCount).keys()).map(i => 
      `hsl(var(--vis-secondary-color) / ${1 - (1 / secondaryCount) * i})`
    ),
  ]
}
