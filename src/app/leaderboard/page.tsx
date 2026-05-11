"use client";

import { motion } from "framer-motion";
import { Trophy, TrendingUp, TrendingDown, Minus, Clock, Zap, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const leaderboardData = [
  {
    rank: 1,
    team: "FlashFill",
    score: 97.4,
    latency: { p50: 8, p99: 22 },
    throughput: 12400,
    correctness: 99.9,
    trend: "up",
    status: "completed",
  },
  {
    rank: 2,
    team: "MarketMakers",
    score: 94.1,
    latency: { p50: 11, p99: 31 },
    throughput: 10800,
    correctness: 99.7,
    trend: "up",
    status: "completed",
  },
  {
    rank: 3,
    team: "OrderFlow",
    score: 91.8,
    latency: { p50: 14, p99: 38 },
    throughput: 9500,
    correctness: 99.5,
    trend: "down",
    status: "completed",
  },
  {
    rank: 4,
    team: "LatencyKings",
    score: 89.3,
    latency: { p50: 9, p99: 28 },
    throughput: 7200,
    correctness: 98.2,
    trend: "up",
    status: "running",
  },
  {
    rank: 5,
    team: "ArbHunters",
    score: 87.6,
    latency: { p50: 16, p99: 42 },
    throughput: 8800,
    correctness: 99.1,
    trend: "same",
    status: "completed",
  },
  {
    rank: 6,
    team: "DepthCharge",
    score: 84.2,
    latency: { p50: 19, p99: 48 },
    throughput: 7600,
    correctness: 97.8,
    trend: "down",
    status: "completed",
  },
  {
    rank: 7,
    team: "SpreadBandits",
    score: 81.5,
    latency: { p50: 22, p99: 55 },
    throughput: 6500,
    correctness: 96.4,
    trend: "same",
    status: "running",
  },
  {
    rank: 8,
    team: "TickTakers",
    score: 78.9,
    latency: { p50: 25, p99: 62 },
    throughput: 5400,
    correctness: 95.1,
    trend: "down",
    status: "completed",
  },
];

function TrendIcon({ trend }: { trend: string }) {
  if (trend === "up") return <TrendingUp className="h-4 w-4 text-emerald-400" />;
  if (trend === "down") return <TrendingDown className="h-4 w-4 text-rose-400" />;
  return <Minus className="h-4 w-4 text-slate-500" />;
}

export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">Leaderboard</h1>
          <p className="text-sm text-slate-400">
            Live rankings based on composite scores across all test dimensions
          </p>
        </div>
        <Badge variant="info" className="animate-pulse">
          <Zap className="mr-1 h-3 w-3" />
          Live Updates
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {leaderboardData.slice(0, 3).map((entry, i) => (
          <motion.div
            key={entry.team}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className={`relative overflow-hidden ${
              i === 0 ? "border-amber-700/50" :
              i === 1 ? "border-slate-600/50" :
              "border-orange-700/50"
            }`}>
              <div className={`absolute top-0 left-0 right-0 h-1 ${
                i === 0 ? "bg-amber-500" :
                i === 1 ? "bg-slate-400" :
                "bg-orange-600"
              }`} />
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                      i === 0 ? "bg-amber-500 text-slate-950" :
                      i === 1 ? "bg-slate-400 text-slate-950" :
                      "bg-orange-600 text-white"
                    }`}>
                      {entry.rank}
                    </div>
                    <CardTitle className="text-base">{entry.team}</CardTitle>
                  </div>
                  <Trophy className={`h-5 w-5 ${
                    i === 0 ? "text-amber-500" :
                    i === 1 ? "text-slate-400" :
                    "text-orange-600"
                  }`} />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-100">{entry.score}</span>
                  <span className="text-sm text-slate-500">/ 100</span>
                </div>
                <Progress value={entry.score} max={100} variant={entry.score > 90 ? "success" : entry.score > 80 ? "default" : "warning"} />
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    p99: {entry.latency.p99}ms
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    {entry.throughput.toLocaleString()} TPS
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Full Rankings</CardTitle>
              <CardDescription>All contestant submissions sorted by composite score</CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="success">Completed: 24</Badge>
              <Badge variant="info">Running: 6</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Latency (p50/p99)</TableHead>
                <TableHead>Throughput</TableHead>
                <TableHead>Correctness</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboardData.map((entry) => (
                <TableRow key={entry.team}>
                  <TableCell>
                    <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      entry.rank === 1 ? "bg-amber-500/20 text-amber-400" :
                      entry.rank === 2 ? "bg-slate-400/20 text-slate-300" :
                      entry.rank === 3 ? "bg-orange-600/20 text-orange-400" :
                      "bg-slate-800 text-slate-400"
                    }`}>
                      {entry.rank}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">{entry.team}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{entry.score}</span>
                      <Progress value={entry.score} max={100} className="w-20" variant={
                        entry.score > 90 ? "success" : entry.score > 80 ? "default" : "warning"
                      } />
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-400">
                    {entry.latency.p50}ms / {entry.latency.p99}ms
                  </TableCell>
                  <TableCell className="text-slate-400">
                    {entry.throughput.toLocaleString()} TPS
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Shield className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-400">{entry.correctness}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      entry.status === "completed" ? "success" :
                      entry.status === "running" ? "info" : "warning"
                    }>
                      {entry.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <TrendIcon trend={entry.trend} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
