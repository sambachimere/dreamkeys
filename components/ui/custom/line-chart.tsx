"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const formatEuro = (value: number) => `${Math.round(value).toLocaleString("fr-FR")} €`;

export const Linechart = ({ benefitsSummaryData = [] }) => {
  const chartData = (benefitsSummaryData || []).map((item) => {
    const monthName = new Date(item.date).toLocaleString("fr-FR", {
      month: "long",
    });
    return {
      month: monthName.charAt(0).toUpperCase() + monthName.slice(1),
      profit: Number(item.total_profit) || 0,
    };
  });

  const totalPeriod = chartData.reduce((sum, item) => sum + item.profit, 0);

  return (
    <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="text-xl font-bold tracking-tight text-darkBlueDK">
            Synthèse des bénéfices
          </CardTitle>
          <CardDescription className="text-sm text-slate-500">
            Évolution mensuelle de vos revenus locatifs nets sur la période sélectionnée
          </CardDescription>
        </div>
        {chartData.length > 0 ? (
          <div className="rounded-xl bg-emerald-50 px-3.5 py-2 text-right">
            <p className="text-xs font-medium text-emerald-700">Bénéfice net cumulé</p>
            <p className="text-lg font-bold text-emerald-800">{formatEuro(totalPeriod)}</p>
          </div>
        ) : null}
      </CardHeader>

      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50">
            <p className="text-sm font-medium text-slate-500">Aucun bénéfice enregistré sur cette période</p>
          </div>
        ) : (
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 16, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="dkProfitFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={64}
                  tickFormatter={formatEuro}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value: number) => [formatEuro(value), "Bénéfice net"]}
                  contentStyle={{
                    borderRadius: "12px",
                    borderColor: "#e2e8f0",
                    boxShadow: "0 4px 16px rgba(15,23,42,0.08)",
                    fontSize: "13px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#059669"
                  strokeWidth={2.5}
                  fill="url(#dkProfitFill)"
                  activeDot={{ r: 5, fill: "#059669", stroke: "#ffffff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
