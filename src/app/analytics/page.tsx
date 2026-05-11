"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Zap,
  Shield,
  TrendingUp,
  Activity,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const latencyDistribution = [
  { bucket: "0-5ms", count: 420 },
  { bucket: "5-10ms", count: 1280 },
  { bucket: "10-15ms", count: 2450 },
  { bucket: "15-20ms", count: 1890 },
  { bucket: "20-30ms", count: 980 },
  { bucket: "30-50ms", count: 340 },
  { bucket: "50-100ms", count: 120 },
  { bucket: ">100ms", count: 45 },
];

const percentileTrends = [
  { time: "T-6", p50: 14, p90: 28, p99: 52 },
  { time: "T-5", p50: 13, p90: 26, p99: 48 },
  { time: "T-4", p50: 12, p90: 25, p99: 46 },
  { time: "T-3", p50: 12, p90: 24, p99: 44 },
  { time: "T-2", p50: 11, p90: 23, p99: 42 },
  { time: "T-1", p50: 11, p90: 22, p99: 40 },
  { time: "Now", p50: 10, p90: 21, p99: 38 },
];

const radarData = [
  { metric: "Latency", A: 95, B: 82, fullMark: 100 },
  { metric: "Throughput", A: 88, B: 94, fullMark: 100 },
  { metric: "Correctness", A: 99, B: 97, fullMark: 100 },
  { metric: "Stability", A: 92, B: 85, fullMark: 100 },
  { metric: "Recovery", A: 78, B: 91, fullMark: 100 },
  { metric: "Scalability", A: 85, B: 88, fullMark: 100 },
];

const throughputComparison = [
  { team: "FlashFill", limit: 12400, sustained: 11200 },
  { team: "MarketMakers", limit: 10800, sustained: 9800 },
  { team: "OrderFlow", limit: 9500, sustained: 8900 },
  { team: "LatencyKings", limit: 8200, sustained: 7800 },
  { team: "ArbHunters", limit: 8800, sustained: 7600 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Analytics</h1>
        <p className="text-sm text-slate-400">
          Deep-dive metrics and comparative analysis across all benchmark dimensions
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>Median Latency</CardDescription>
                <Clock className="h-4 w-4 text-cyan-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-100">10.2ms</div>
              <div className="mt-1 flex items-center text-xs text-emerald-400">
                <TrendingUp className="mr-1 h-3 w-3" />
                -1.8ms from baseline
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>Peak Throughput</CardDescription>
                <Zap className="h-4 w-4 text-amber-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-100">12,400 TPS</div>
              <div className="mt-1 flex items-center text-xs text-emerald-400">
                <TrendingUp className="mr-1 h-3 w-3" />
                +14% vs last run
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>Fill Accuracy</CardDescription>
                <Shield className="h-4 w-4 text-emerald-400" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-100">99.97%</div>
              <div className="mt-1 flex items-center text-xs text-slate-400">
                <Activity className="mr-1 h-3 w-3" />
                12 mismatches total
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Latency Distribution</CardTitle>
                <CardDescription>Order acknowledgment time histogram</CardDescription>
              </div>
              <Badge variant="info">All Tests</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={latencyDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="bucket" type="category" stroke="#64748b" fontSize={12} width={60} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    borderRadius: "8px",
                    color: "#f1f5f9",
                  }}
                />
                <Bar dataKey="count" fill="#22d3ee" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Percentile Trends</CardTitle>
                <CardDescription>p50, p90, p99 over test duration</CardDescription>
              </div>
              <Badge variant="success">Improving</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={percentileTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} label={{ value: "ms", angle: -90, position: "insideLeft", fill: "#64748b" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    borderRadius: "8px",
                    color: "#f1f5f9",
                  }}
                />
                <Line type="monotone" dataKey="p50" stroke="#22d3ee" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="p90" stroke="#818cf8" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="p99" stroke="#f59e0b" strokeWidth={2} dot={false} />
                <Legend wrapperStyle={{ color: "#94a3b8" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Score Radar</CardTitle>
            <CardDescription>Multi-dimensional performance comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} />
                <Radar name="FlashFill" dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} strokeWidth={2} />
                <Radar name="MarketMakers" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2} />
                <Legend wrapperStyle={{ color: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    borderRadius: "8px",
                    color: "#f1f5f9",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Throughput Comparison</CardTitle>
                <CardDescription>Limit vs sustained TPS by team</CardDescription>
              </div>
              <Badge variant="default">Top 5</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={throughputComparison} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="team" type="category" stroke="#64748b" fontSize={12} width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    borderRadius: "8px",
                    color: "#f1f5f9",
                  }}
                />
                <Legend wrapperStyle={{ color: "#94a3b8" }} />
                <Bar dataKey="limit" name="Peak TPS" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                <Bar dataKey="sustained" name="Sustained TPS" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-cyan-400" />
            <CardTitle>Test Methodology</CardTitle>
          </div>
          <CardDescription>
            How benchmarks are computed and scored
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-cyan-400" />
                <h4 className="font-semibold text-slate-200">Latency</h4>
              </div>
              <p className="text-sm text-slate-400">
                Measures order acknowledgment time. Scored using p50 (30%), p90 (35%), and p99 (35%) weights.
                Lower is better.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-amber-400" />
                <h4 className="font-semibold text-slate-200">Throughput</h4>
              </div>
              <p className="text-sm text-slate-400">
                Maximum sustained transactions per second before degradation. Tests run for 10 minutes at increasing loads.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-4 w-4 text-emerald-400" />
                <h4 className="font-semibold text-slate-200">Correctness</h4>
              </div>
              <p className="text-sm text-slate-400">
                Validates price-time priority and fill accuracy against a reference orderbook. Any mismatch penalizes score.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
