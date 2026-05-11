"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileCode,
  Cpu,
  Clock,
  CheckCircle,
  AlertCircle,
  X,
  ChevronRight,
  HardDrive,
  MemoryStick,
  Globe,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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

const languageOptions = [
  { id: "cpp", label: "C++", icon: "⚡" },
  { id: "rust", label: "Rust", icon: "🦀" },
  { id: "go", label: "Go", icon: "🔵" },
  { id: "java", label: "Java", icon: "☕" },
];

const mockSubmissions = [
  {
    id: "sub-001",
    team: "FlashFill",
    language: "Rust",
    uploaded: "2 hours ago",
    status: "deployed",
    cpu: "2 cores",
    memory: "512MB",
    endpoint: "wss://bot1.iicpc.dev/sub-001",
  },
  {
    id: "sub-002",
    team: "MarketMakers",
    language: "C++",
    uploaded: "5 hours ago",
    status: "building",
    progress: 65,
    cpu: "4 cores",
    memory: "1GB",
    endpoint: null,
  },
  {
    id: "sub-003",
    team: "LatencyKings",
    language: "Go",
    uploaded: "1 day ago",
    status: "testing",
    cpu: "2 cores",
    memory: "256MB",
    endpoint: "wss://bot3.iicpc.dev/sub-003",
  },
  {
    id: "sub-004",
    team: "HFTDreams",
    language: "C++",
    uploaded: "2 days ago",
    status: "failed",
    cpu: "4 cores",
    memory: "2GB",
    endpoint: null,
  },
  {
    id: "sub-005",
    team: "OrderFlow",
    language: "Rust",
    uploaded: "3 days ago",
    status: "deployed",
    cpu: "2 cores",
    memory: "512MB",
    endpoint: "wss://bot5.iicpc.dev/sub-005",
  },
];

function UploadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [selectedLang, setSelectedLang] = useState("rust");
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="w-full max-w-lg rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-100">New Submission</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Language</label>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {languageOptions.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setSelectedLang(lang.id)}
                    className={`flex flex-col items-center gap-1 rounded-lg border p-3 text-sm transition-colors ${
                      selectedLang === lang.id
                        ? "border-cyan-500 bg-cyan-950/30 text-cyan-400"
                        : "border-slate-700 bg-slate-800/50 text-slate-400 hover:bg-slate-800"
                    }`}
                  >
                    <span className="text-xl">{lang.icon}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Source Code</label>
              <div
                onDragEnter={() => setDragActive(true)}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
                }}
                onDragOver={(e) => e.preventDefault()}
                className={`mt-2 flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
                  dragActive
                    ? "border-cyan-500 bg-cyan-950/20"
                    : "border-slate-700 bg-slate-800/30 hover:border-slate-600"
                }`}
              >
                <Upload className="h-8 w-8 text-slate-500 mb-2" />
                <p className="text-sm text-slate-400">
                  {file ? file.name : "Drag and drop your source files here"}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Supports .zip, .tar.gz, or individual source files
                </p>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0])}
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button variant="outline" size="sm" className="mt-3">
                    Browse Files
                  </Button>
                </label>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">Resource Limits</label>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Cpu className="h-4 w-4" />
                    CPU
                  </div>
                  <select className="mt-1 w-full bg-transparent text-sm text-slate-200 focus:outline-none">
                    <option>2 Cores</option>
                    <option>4 Cores</option>
                    <option>8 Cores</option>
                  </select>
                </div>
                <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <MemoryStick className="h-4 w-4" />
                    Memory
                  </div>
                  <select className="mt-1 w-full bg-transparent text-sm text-slate-200 focus:outline-none">
                    <option>512 MB</option>
                    <option>1 GB</option>
                    <option>2 GB</option>
                  </select>
                </div>
              </div>
            </div>

            <Button className="w-full" size="lg">
              <Upload className="mr-2 h-4 w-4" />
              Submit for Benchmarking
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function SubmissionsPage() {
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100">Submissions</h1>
          <p className="text-sm text-slate-400">
            Manage contestant code uploads and sandbox deployments
          </p>
        </div>
        <Button onClick={() => setUploadOpen(true)}>
          <Upload className="mr-2 h-4 w-4" />
          New Submission
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Total", value: "248", icon: FileCode },
          { label: "Deployed", value: "186", icon: CheckCircle, color: "text-emerald-400" },
          { label: "Building", value: "32", icon: Clock, color: "text-cyan-400" },
          { label: "Failed", value: "12", icon: AlertCircle, color: "text-rose-400" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4 p-4">
              <stat.icon className={`h-8 w-8 ${stat.color || "text-slate-400"}`} />
              <div>
                <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Submissions</CardTitle>
          <CardDescription>Track build, deployment, and testing status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Language</TableHead>
                <TableHead>Resources</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSubmissions.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell className="font-mono text-xs text-slate-400">{sub.id}</TableCell>
                  <TableCell className="font-medium">{sub.team}</TableCell>
                  <TableCell>
                    <Badge variant="default">{sub.language}</Badge>
                  </TableCell>
                  <TableCell className="text-slate-400 text-sm">
                    <div className="flex items-center gap-1">
                      <Cpu className="h-3 w-3" /> {sub.cpu}
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <HardDrive className="h-3 w-3" /> {sub.memory}
                    </div>
                  </TableCell>
                  <TableCell>
                    {sub.status === "building" ? (
                      <div className="w-28">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="h-3 w-3 text-cyan-400 animate-spin" />
                          <span className="text-xs text-cyan-400">Building</span>
                        </div>
                        <Progress value={sub.progress ?? 0} max={100} />
                      </div>
                    ) : (
                      <Badge variant={
                        sub.status === "deployed" ? "success" :
                        sub.status === "testing" ? "info" :
                        sub.status === "failed" ? "danger" : "default"
                      }>
                        {sub.status}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {sub.endpoint ? (
                      <div className="flex items-center gap-1 text-xs text-cyan-400">
                        <Globe className="h-3 w-3" />
                        <span className="truncate max-w-[200px]">{sub.endpoint}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-600">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <UploadModal isOpen={uploadOpen} onClose={() => setUploadOpen(false)} />
    </div>
  );
}
