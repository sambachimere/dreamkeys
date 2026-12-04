"use client";

import Link from "next/link";
import { ArrowRight, Bell, CheckCircle2, FileText, Wrench } from "lucide-react";

type ActivityNotification = {
  id: string;
  category: "application" | "intervention" | "payment";
  title: string;
  subtitle: string;
  href: string;
  dateLabel: string;
};

export const NotificationsPage = ({ notifications = [] }: { notifications?: ActivityNotification[] }) => {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-5 py-8 sm:px-6 lg:px-8">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pinkDK">Activité en temps réel</p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK">Centre de notifications</h1>
      </header>

      {notifications.length === 0 ? (
        <div className="rounded-2xl border border-stone-200/80 bg-[#F7F5F2]/60 p-10 text-center">
          <Bell className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
          <p className="mt-3 font-serif text-xl font-medium text-darkBlueDK">Aucune nouvelle notification</p>
          <p className="mt-1 text-sm text-slate-500">
            Vous serez informé ici dès réception d&apos;une candidature, d&apos;un virement ou d&apos;une intervention.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-stone-200/80 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-surface">
          {notifications.map((item) => {
            const Icon =
              item.category === "intervention" ? Wrench : item.category === "payment" ? CheckCircle2 : FileText;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#F7F5F2]/70"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F5F2] text-darkBlueDK">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-darkBlueDK group-hover:text-pinkDK">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-slate-500">{item.subtitle}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 text-xs text-slate-400">
                  <span>{item.dateLabel}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-darkBlueDK" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
