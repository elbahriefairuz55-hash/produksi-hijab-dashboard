"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Factory,
  MapPin,
  Menu,
  PackageCheck,
  Scissors,
  Send,
  Shirt,
  Sparkles,
  Truck,
  XCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const navigation = [
  { icon: Boxes, label: "Dashboard Home" },
  { icon: Truck, label: "Tracking Barang" },
  { icon: Factory, label: "Produksi" },
  { icon: Shirt, label: "Stok Bahan" },
  { icon: ClipboardCheck, label: "QC & Reject" },
];

const kpis = [
  { label: "Ready Stock", value: "8.420", delta: "+12%", icon: PackageCheck, tone: "bg-emerald-50 text-emerald-700" },
  { label: "On Progress", value: "2.180", delta: "6 batch", icon: Factory, tone: "bg-amber-50 text-amber-700" },
  { label: "Reject", value: "74", delta: "-3.2%", icon: XCircle, tone: "bg-rose-50 text-rose-700" },
  { label: "Barang OTW", value: "940", delta: "3 resi", icon: Truck, tone: "bg-sky-50 text-sky-700" },
];

const progressData = [
  { day: "Sen", selesai: 480, target: 520 },
  { day: "Sel", selesai: 620, target: 650 },
  { day: "Rab", selesai: 590, target: 700 },
  { day: "Kam", selesai: 760, target: 760 },
  { day: "Jum", selesai: 820, target: 840 },
  { day: "Sab", selesai: 680, target: 720 },
];

const tracking = [
  { status: "Dibeli", meta: "Bahan voal premium • Tangerang", done: true },
  { status: "Dikirim", meta: "Cargo berangkat 08.30 WIB", done: true },
  { status: "Sampai Tasik", meta: "Estimasi tiba sore ini", done: true },
  { status: "Dicek QC", meta: "Menunggu pengecekan warna", done: false },
  { status: "Masuk Produksi", meta: "Slot produksi batch Rumi-24", done: false },
];

const productionRows = [
  { step: "Cutting", owner: "Tim A", progress: 92, qty: "1.840 pcs" },
  { step: "Jahit", owner: "Tim B", progress: 76, qty: "1.520 pcs" },
  { step: "Neci", owner: "Tim C", progress: 64, qty: "1.280 pcs" },
  { step: "Setrika", owner: "Tim D", progress: 58, qty: "1.160 pcs" },
  { step: "Packing", owner: "Tim E", progress: 41, qty: "820 pcs" },
  { step: "QC", owner: "Koordinator", progress: 33, qty: "660 pcs" },
  { step: "Ready", owner: "Gudang", progress: 28, qty: "560 pcs" },
];

const materials = [
  { name: "Voal Ultrafine", color: "Ivory", stock: "210 roll", status: "Aman" },
  { name: "Paris Premium", color: "Sage", stock: "74 roll", status: "Pantau" },
  { name: "Ceruty Baby Doll", color: "Mocca", stock: "31 roll", status: "Kritis" },
  { name: "Voal Motif", color: "Dusty Pink", stock: "118 roll", status: "Aman" },
];

const rejectData = [
  { reason: "Jahitan loncat", total: 28 },
  { reason: "Noda", total: 21 },
  { reason: "Bolong", total: 14 },
  { reason: "Ukuran tidak sesuai", total: 11 },
];

const criticalStock = ["Ceruty Mocca tersisa 31 roll", "Label woven gold tersisa 1.200 pcs", "Polybag matte size M tersisa 900 pcs"];
const issues = ["Mesin neci 02 perlu servis ringan", "Batch Sage menunggu approval shade", "2 resi bahan belum update manifest"];

function statusVariant(status: string) {
  if (status === "Aman") return "bg-emerald-50 text-emerald-700";
  if (status === "Pantau") return "bg-amber-50 text-amber-700";
  return "bg-rose-50 text-rose-700";
}

export function DashboardShell() {
  return (
    <main className="min-h-screen overflow-hidden text-primary">
      <div className="luxury-grid fixed inset-0 -z-10 opacity-80" />
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-6 p-4 md:p-6 lg:flex-row lg:p-8">
        <aside className="lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] lg:w-72">
          <Card className="flex h-full flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between gap-3 px-2 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-accent">MAISON</p>
                    <h1 className="font-serif text-xl font-semibold">Hijab Ops</h1>
                  </div>
                </div>
                <Button className="lg:hidden" variant="ghost" size="icon" aria-label="Buka menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </div>

              <nav className="mt-8 grid gap-2 text-sm font-medium">
                {navigation.map((item, index) => (
                  <a
                    key={item.label}
                    href={`#section-${index}`}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-primary/5",
                      index === 0 && "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-8 rounded-3xl bg-gradient-to-br from-primary to-[#4d5b50] p-5 text-primary-foreground">
              <p className="text-xs uppercase tracking-[0.25em] text-white/60">Live sync</p>
              <h2 className="mt-2 text-lg font-semibold">Tangerang ↔ Tasikmalaya</h2>
              <p className="mt-2 text-sm text-white/70">Update produksi terakhir 4 menit lalu oleh Koordinator Tasik.</p>
            </div>
          </Card>
        </aside>

        <section className="min-w-0 flex-1 space-y-6">
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-white/70 bg-white/65 p-6 shadow-soft backdrop-blur-xl md:p-8"
          >
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div className="max-w-3xl">
                <Badge variant="accent" className="mb-4">Production Command Center</Badge>
                <h2 className="font-serif text-4xl font-semibold tracking-tight text-primary md:text-6xl">
                  Monitoring produksi hijab yang rapi, cepat, dan elegan.
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
                  Satu dashboard untuk owner di Tangerang memantau stok, pengiriman bahan, progres jahit, hingga reject dari koordinator produksi Tasikmalaya.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline"><MapPin className="mr-2 h-4 w-4" /> Tasikmalaya</Button>
                <Button>Export laporan <ArrowUpRight className="ml-2 h-4 w-4" /></Button>
              </div>
            </div>
          </motion.header>

          <section id="section-0" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        <p className="mt-3 text-3xl font-semibold tracking-tight">{item.value}</p>
                      </div>
                      <div className={cn("rounded-2xl p-3", item.tone)}>
                        <item.icon className="h-5 w-5" />
                      </div>
                    </div>
                    <Badge variant="outline" className="mt-5">{item.delta} bulan ini</Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.45fr_0.9fr]">
            <Card>
              <CardHeader>
                <CardTitle>Grafik Progress Produksi</CardTitle>
                <CardDescription>Perbandingan output selesai dengan target harian.</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressData} margin={{ left: -20, right: 8, top: 10 }}>
                    <defs>
                      <linearGradient id="done" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2F3A32" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#2F3A32" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(47,58,50,0.10)" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 18, border: "1px solid #eadfd1" }} />
                    <Area type="monotone" dataKey="target" stroke="#A67C52" strokeWidth={2} fill="transparent" />
                    <Area type="monotone" dataKey="selesai" stroke="#2F3A32" strokeWidth={3} fill="url(#done)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Stok Kritis</CardTitle>
                  <CardDescription>Item yang perlu segera dibeli atau dikirim.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {criticalStock.map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-amber-50/80 p-3 text-sm">
                      <AlertTriangle className="h-4 w-4 text-amber-700" />
                      {item}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Kendala Hari Ini</CardTitle>
                  <CardDescription>Catatan operasional dari Tasikmalaya.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {issues.map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-primary/5 p-3 text-sm">
                      <Clock3 className="h-4 w-4 text-accent" />
                      {item}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="section-1" className="grid gap-6 xl:grid-cols-[0.9fr_1.35fr]">
            <Card>
              <CardHeader>
                <CardTitle>Tracking Barang</CardTitle>
                <CardDescription>Timeline modern dari pembelian bahan sampai produksi.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative space-y-0 pl-2">
                  {tracking.map((item, index) => (
                    <div key={item.status} className="relative flex gap-4 pb-8 last:pb-0">
                      {index !== tracking.length - 1 && <span className="absolute left-[15px] top-8 h-full w-px bg-border" />}
                      <div className={cn("z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-white", item.done ? "border-primary text-primary" : "border-border text-muted-foreground")}>
                        {item.done ? <CheckCircle2 className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                      </div>
                      <div className="-mt-1 rounded-2xl bg-white/60 p-4 ring-1 ring-border/70">
                        <p className="font-semibold">{item.status}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{item.meta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card id="section-2">
              <CardHeader>
                <CardTitle>Produksi</CardTitle>
                <CardDescription>Progress per proses: cutting, jahit, neci, setrika, packing, QC, ready.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-hidden rounded-3xl border border-border bg-white/50">
                  {productionRows.map((row) => (
                    <div key={row.step} className="grid gap-3 border-b border-border p-4 last:border-b-0 md:grid-cols-[130px_90px_1fr_90px] md:items-center">
                      <div className="flex items-center gap-3 font-semibold"><Scissors className="h-4 w-4 text-accent" /> {row.step}</div>
                      <p className="text-sm text-muted-foreground">{row.owner}</p>
                      <Progress value={row.progress} />
                      <p className="text-sm font-medium text-primary md:text-right">{row.qty}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <Card id="section-3">
              <CardHeader>
                <CardTitle>Stok Bahan</CardTitle>
                <CardDescription>Kontrol bahan, warna, jumlah stok, dan status ketersediaan.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto rounded-3xl border border-border bg-white/50">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead className="bg-primary/5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      <tr>
                        <th className="px-5 py-4">Nama bahan</th>
                        <th className="px-5 py-4">Warna</th>
                        <th className="px-5 py-4">Stok</th>
                        <th className="px-5 py-4">Status stok</th>
                      </tr>
                    </thead>
                    <tbody>
                      {materials.map((material) => (
                        <tr key={`${material.name}-${material.color}`} className="border-t border-border">
                          <td className="px-5 py-4 font-semibold">{material.name}</td>
                          <td className="px-5 py-4 text-muted-foreground">{material.color}</td>
                          <td className="px-5 py-4">{material.stock}</td>
                          <td className="px-5 py-4"><span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusVariant(material.status))}>{material.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card id="section-4">
              <CardHeader>
                <CardTitle>QC & Reject</CardTitle>
                <CardDescription>Penyebab reject paling banyak pada batch berjalan.</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rejectData} layout="vertical" margin={{ left: 25, right: 12 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(47,58,50,0.10)" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="reason" type="category" width={112} axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: 18, border: "1px solid #eadfd1" }} />
                    <Bar dataKey="total" fill="#A67C52" radius={[0, 12, 12, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </section>
        </section>
      </div>
    </main>
  );
}
