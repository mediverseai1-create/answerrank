"use client";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
export function Trend({ data }: { data: { day: string; score: number }[] }) {
  return (<div style={{ height: 240 }}><ResponsiveContainer><LineChart data={data}><CartesianGrid stroke="#1c1c1f" /><XAxis dataKey="day" stroke="#52525b" /><YAxis domain={[0, 100]} stroke="#52525b" unit="%" /><Tooltip contentStyle={{ background: "#0b0b0c", border: "1px solid #27272a" }} /><Line dataKey="score" stroke="#7be0b9" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div>);
}
