"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Clock,
  Layers,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const mockLatencyData = [
  { time: "00:00", p50: 12, p90: 24, p99: 45 },
  { time: "04:00", p50: 15, p90: 28, p99: 52 },
  { time: "08:00", p50: 11, p90: 22, p99: 41 },
  { time: "12:00", p50: 18, p90: 35, p99: 68 },
  { time: "16:00", p50: 14, p90: 27, p99: 49 },
  { time: "20:00", p50: 10, p90: 20, p99: 38 },
  { time: "23:59", p50: 13, p90: 25, p99: 44 },
];

const mockThroughputData = [
  { time: "00:00", tps: 4500 },
  { time: "04:00", tps: 3200 },
  { time: "08:00", tps: 7800 },
  { time: "12:00", tps: 9200 },
  { time: "16:00", tps: 6500 },
  { time: "20:00", tps: 4100 },
  { time: "23:59", tps: 2800 },
];

const recentSubmissions = [
  { id: "sub-001", team: "FlashFill", status: "running", score: 94.2, time: "2m ago" },
  { id: "sub-002", team: "MarketMakers", status: "completed", score: 91.7, time: "15m ago" },
  { id: "sub-003", team: "LatencyKings", status: "queued", score: null, time: "32m ago" },
  { id: "sub-004", team: "HFTDreams", status: "failed", score: null, time: "1h ago" },
  { id: "sub-005", team: "OrderFlow", status: "completed", score: 88.4, time: "2h ago" },
];

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardDescription>{title}</CardDescription>
          <div className={`rounded-lg p-2 ${color}`}>
            <Icon className="h-4 w-4 text-white" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-slate-100">{value}</div>
        <p className="mt-1 flex items-center text-xs text-emerald-400">
          <ArrowUpRight className="mr-1 h-3 w-3" />
          {change}
        </p>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-400">
          Real-time overview of the benchmarking platform
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Tests"
          value="12"
          change="+3 from yesterday"
          icon={Activity}
          color="bg-cyan-600"
        />
        <StatCard
          title="Total Submissions"
          value="248"
          change="+18 this week"
          icon={Layers}
          color="bg-indigo-600"
        />
        <StatCard
          title="Bot Fleet Size"
          value="4,200"
          change="Peak capacity 89%"
          icon={Bot}
          color="bg-emerald-600"
        />
        <StatCard
          title="Avg Latency (p99)"
          value="42ms"
          change="-8ms improvement"
          icon={Clock}
          color="bg-amber-600"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Latency Trends</CardTitle>
                <CardDescription>p50, p90, p99 across all active tests</CardDescription>
              </div>
              <Badge variant="info">Live</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={mockLatencyData}>
                <defs>
                  <linearGradient id="p50" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="p99" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area type="monotone" dataKey="p50" stroke="#22d3ee" fillOpacity={1} fill="url(#p50)" strokeWidth={2} />
                <Area type="monotone" dataKey="p90" stroke="#818cf8" strokeWidth={2} fill="transparent" />
                <Area type="monotone" dataKey="p99" stroke="#f59e0b" fillOpacity={1} fill="url(#p99)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Throughput Over Time</CardTitle>
                <CardDescription>Transactions per second (TPS)</CardDescription>
              </div>
              <Badge variant="success">Healthy</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={mockThroughputData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    borderRadius: "8px",
                    color: "#f1f5f9",
                  }}
                />
                <Bar dataKey="tps" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Submissions</CardTitle>
            <CardDescription>Latest contestant code uploads and test results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSubmissions.map((sub) => (
                <motion.div
                  key={sub.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      sub.status === "running" ? "bg-cyan-400 animate-pulse" :
                      sub.status === "completed" ? "bg-emerald-400" :
                      sub.status === "queued" ? "bg-amber-400" :
                      "bg-rose-400"
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-slate-200">{sub.team}</p>
                      <p className="text-xs text-slate-500">{sub.id} &middot; {sub.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        sub.status === "completed"
                          ? "success"
                          : sub.status === "running"
                          ? "info"
                          : sub.status === "queued"
                          ? "warning"
                          : "danger"
                      }
                    >
                      {sub.status}
                    </Badge>
                    {sub.score && (
                      <div className="flex items-center gap-1 text-sm font-semibold text-emerald-400">
                        <TrendingUp className="h-3 w-3" />
                        {sub.score}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Infrastructure component status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Submission API", status: "Operational", icon: Layers, color: "text-emerald-400" },
              { name: "Sandbox Engine", status: "Operational", icon: Shield, color: "text-emerald-400" },
              { name: "Bot Fleet", status: "Degraded", icon: Bot, color: "text-amber-400" },
              { name: "Telemetry", status: "Operational", icon: Activity, color: "text-emerald-400" },
              { name: "Leaderboard", status: "Operational", icon: Zap, color: "text-emerald-400" },
            ].map((service) => (
              <div key={service.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <service.icon className={`h-4 w-4 ${service.color}`} />
                  <span className="text-sm text-slate-300">{service.name}</span>
                </div>
                <span className={`text-xs font-medium ${service.color}`}>{service.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
