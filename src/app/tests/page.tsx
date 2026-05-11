"use client";

import { motion } from "framer-motion";
import {
  Play,
  Pause,
  Square,
  Bot,
  Zap,
  Clock,
  Activity,
  Target,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const testRuns = [
  {
    id: "test-001",
    submission: "FlashFill",
    status: "running",
    bots: 1200,
    duration: "00:04:32",
    progress: 45,
    metrics: {
      ordersSent: 4820000,
      ackLatency: 12,
      throughput: 12400,
      errors: 0,
    },
    profile: "peak_volatility",
  },
  {
    id: "test-002",
    submission: "MarketMakers",
    status: "running",
    bots: 800,
    duration: "00:02:18",
    progress: 23,
    metrics: {
      ordersSent: 2100000,
      ackLatency: 18,
      throughput: 9800,
      errors: 12,
    },
    profile: "sustained",
  },
  {
    id: "test-003",
    submission: "LatencyKings",
    status: "completed",
    bots: 2000,
    duration: "00:10:00",
    progress: 100,
    metrics: {
      ordersSent: 15200000,
      ackLatency: 9,
      throughput: 8200,
      errors: 3,
    },
    profile: "burst",
  },
  {
    id: "test-004",
    submission: "OrderFlow",
    status: "completed",
    bots: 1500,
    duration: "00:10:00",
    progress: 100,
    metrics: {
      ordersSent: 12800000,
      ackLatency: 15,
      throughput: 9500,
      errors: 0,
    },
    profile: "mixed",
  },
  {
    id: "test-005",
    submission: "HFTDreams",
    status: "failed",
    bots: 500,
    duration: "00:01:45",
    progress: 17,
    metrics: {
      ordersSent: 890000,
      ackLatency: 34,
      throughput: 3200,
      errors: 145,
    },
    profile: "peak_volatility",
  },
];

const botFleetStatus = [
  { region: "us-east-1", bots: 3200, healthy: true, load: 78 },
  { region: "eu-west-1", bots: 2100, healthy: true, load: 65 },
  { region: "ap-south-1", bots: 1500, healthy: true, load: 52 },
  { region: "us-west-2", bots: 800, healthy: false, load: 91 },
];

export default function TestsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">Test Runs</h1>
          <p className="text-sm text-slate-400">
            Active and completed benchmark runs across the distributed bot fleet
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button>
            <Play className="mr-2 h-4 w-4" />
            New Test
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Running", value: "2", icon: Play, color: "text-cyan-400" },
          { label: "Completed", value: "24", icon: Target, color: "text-emerald-400" },
          { label: "Total Bots", value: "7,600", icon: Bot, color: "text-indigo-400" },
          { label: "Total Orders", value: "34.2M", icon: Zap, color: "text-amber-400" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-4">
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
              <div>
                <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {testRuns.map((test, i) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className={`border-l-4 ${
                test.status === "running" ? "border-l-cyan-500" :
                test.status === "completed" ? "border-l-emerald-500" :
                "border-l-rose-500"
              }`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-slate-100">{test.submission}</h3>
                        <Badge variant={
                          test.status === "running" ? "info" :
                          test.status === "completed" ? "success" :
                          "danger"
                        }>
                          {test.status}
                        </Badge>
                        <Badge variant="default" className="text-xs">{test.profile}</Badge>
                      </div>
                      <p className="mt-1 text-xs text-slate-500 font-mono">{test.id}</p>

                      <div className="mt-3 grid grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-slate-500">Bots</p>
                          <p className="text-sm font-medium text-slate-200">{test.bots.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Orders Sent</p>
                          <p className="text-sm font-medium text-slate-200">{(test.metrics.ordersSent / 1000000).toFixed(1)}M</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Ack Latency</p>
                          <p className="text-sm font-medium text-slate-200">{test.metrics.ackLatency}ms</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Throughput</p>
                          <p className="text-sm font-medium text-slate-200">{test.metrics.throughput.toLocaleString()} TPS</p>
                        </div>
                      </div>

                      {test.status === "running" && (
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-slate-400">{test.duration} elapsed</span>
                            <span className="text-cyan-400">{test.progress}%</span>
                          </div>
                          <Progress value={test.progress} max={100} variant="default" />
                        </div>
                      )}
                    </div>

                    <div className="ml-4 flex flex-col gap-2">
                      {test.status === "running" ? (
                        <>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Pause className="h-4 w-4 text-amber-400" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Square className="h-4 w-4 text-rose-400" />
                          </Button>
                        </>
                      ) : test.status === "completed" ? (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <ArrowRight className="h-4 w-4 text-slate-400" />
                        </Button>
                      ) : (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <RotateCcw className="h-4 w-4 text-slate-400" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Bot Fleet Status</CardTitle>
            <CardDescription>Regional bot distribution and health</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {botFleetStatus.map((region) => (
              <div key={region.region} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${region.healthy ? "bg-emerald-400" : "bg-rose-400"}`} />
                    <span className="text-sm font-medium text-slate-200">{region.region}</span>
                  </div>
                  <span className="text-xs text-slate-400">{region.bots.toLocaleString()} bots</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={region.load} max={100} variant={
                    region.load > 90 ? "danger" : region.load > 70 ? "warning" : "success"
                  } />
                  <span className="text-xs text-slate-400 w-8">{region.load}%</span>
                </div>
              </div>
            ))}

            <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/50 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-4 w-4 text-cyan-400" />
                <span className="text-sm font-medium text-slate-200">Global Load</span>
              </div>
              <div className="text-2xl font-bold text-slate-100">72%</div>
              <p className="text-xs text-slate-500">Average across all regions</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
