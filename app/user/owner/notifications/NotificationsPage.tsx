"use client";

import Link from "next/link";
import { Bell, ChevronRight } from "lucide-react";

type ActivityNotification = {
  id: string;
  category: "application" | "intervention" | "payment";
  title: string;
  subtitle: string;
  href: string;
  dateLabel: string;
};

const CATEGORY_LABELS: Record<ActivityNotification["category"], string> = {
  intervention: "Intervention",
  payment: "Virement",
  application: "Logement",
};

export const NotificationsPage = ({ notifications = [] }: { notifications?: ActivityNotification[] }) => {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <header className="space-y-1 border-b border-slate-200/80 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Notifications</h1>
        <p className="text-sm text-slate-500">Suivi chronologique de vos loyers, logements et demandes techniques.</p>
      </header>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-surface">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-darkBlueDK">
            <Bell className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-base font-semibold text-darkBlueDK">Aucune nouvelle notification</p>
          <p className="mt-1 text-sm text-slate-500">
            Vous serez informé ici dès réception d&apos;une candidature, d&apos;un virement ou d&apos;une intervention.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
          {notifications.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-slate-50/80"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <p className="truncate text-sm font-medium text-darkBlueDK group-hover:text-pinkDK">{item.title}</p>
                </div>
                <p className="truncate text-xs text-slate-500">{item.subtitle}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-xs tabular-nums text-slate-400">
                <span>{item.dateLabel}</span>
                <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-darkBlueDK" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
