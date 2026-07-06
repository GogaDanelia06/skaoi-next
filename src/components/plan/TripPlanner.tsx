"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  Check,
  CalendarRange,
  Users,
  Ticket,
  Minus,
  Plus,
  ArrowRight,
  ArrowLeft,
  PartyPopper,
} from "lucide-react";
import type { Localized } from "@/data/types";
import { pick } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type PlannerResort = {
  slug: string;
  name: Localized;
  region: Localized;
  passPrice: { adult: number; child: number };
  cardImage: string;
};

const PASS_DAYS: Record<string, number> = { passDay: 1, pass3: 3, pass6: 6 };
const RENTAL_RATE: Record<string, number> = {
  rentalNone: 0,
  rentalSki: 35,
  rentalSnowboard: 40,
};
const LESSON_RATE: Record<string, number> = {
  lessonNone: 0,
  lessonGroup: 60,
  lessonPrivate: 150,
};

export function TripPlanner({
  locale,
  resorts,
  preselect,
}: {
  locale: string;
  resorts: PlannerResort[];
  preselect?: string;
}) {
  const t = useTranslations("plan");
  const [step, setStep] = useState(0);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [resortSlug, setResortSlug] = useState(
    preselect && resorts.some((r) => r.slug === preselect) ? preselect : "",
  );
  const [passType, setPassType] = useState("passDay");
  const [rental, setRental] = useState("rentalNone");
  const [lessons, setLessons] = useState("lessonNone");
  const [confirmed, setConfirmed] = useState(false);

  const resort = resorts.find((r) => r.slug === resortSlug);
  const days = PASS_DAYS[passType];

  const nights = useMemo(() => {
    if (!arrival || !departure) return 0;
    const a = new Date(arrival).getTime();
    const d = new Date(departure).getTime();
    return Math.max(0, Math.round((d - a) / 86_400_000));
  }, [arrival, departure]);

  const passCost = resort
    ? (resort.passPrice.adult * adults + resort.passPrice.child * children) * days
    : 0;
  const rentalCost = RENTAL_RATE[rental] * (adults + children) * days;
  const lessonCost = LESSON_RATE[lessons] * days;
  const total = passCost + rentalCost + lessonCost;
  const guests = adults + children;

  const steps = [t("stepDates"), t("stepResort"), t("stepOptions"), t("stepReview")];
  const canNext =
    (step === 0 && !!arrival && !!departure && nights > 0 && adults >= 1) ||
    (step === 1 && !!resort) ||
    step === 2 ||
    step === 3;

  if (confirmed) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-line bg-surface/50 p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
          <PartyPopper className="h-8 w-8" />
        </div>
        <h2 className="mt-6 font-display text-3xl font-bold text-fg">
          {t("confirmedTitle")}
        </h2>
        <p className="mt-3 text-muted">{t("confirmedText")}</p>
        {resort && (
          <div className="mt-6 rounded-2xl bg-fg/5 p-4 text-left text-sm text-muted">
            <div className="flex justify-between">
              <span>{pick(resort.name, locale)}</span>
              <span className="font-semibold text-fg">
                {guests} · {days}d
              </span>
            </div>
            <div className="mt-2 flex justify-between border-t border-line pt-2">
              <span>{t("total")}</span>
              <span className="font-display text-lg font-bold text-brand-300">
                ₾{total.toLocaleString()}
              </span>
            </div>
          </div>
        )}
        <div className="mt-8">
          <Button
            onClick={() => {
              setConfirmed(false);
              setStep(0);
            }}
            variant="secondary"
          >
            {t("editTrip")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div>
        {/* step indicator */}
        <ol className="mb-8 flex items-center gap-2">
          {steps.map((label, i) => (
            <li key={i} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition",
                  i === step
                    ? "bg-brand-500 text-night-950"
                    : i < step
                      ? "bg-brand-500/20 text-brand-200"
                      : "bg-fg/5 text-subtle",
                )}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </button>
              <span
                className={cn(
                  "hidden truncate text-sm sm:block",
                  i === step ? "text-fg" : "text-subtle",
                )}
              >
                {label}
              </span>
              {i < steps.length - 1 && (
                <span className="h-px flex-1 bg-fg/10" />
              )}
            </li>
          ))}
        </ol>

        <div className="rounded-3xl border border-line bg-surface/40 p-6 sm:p-8">
          {step === 0 && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("arrival")} icon={<CalendarRange className="h-4 w-4" />}>
                  <input
                    type="date"
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    className="w-full bg-transparent text-fg outline-none"
                  />
                </Field>
                <Field label={t("departure")} icon={<CalendarRange className="h-4 w-4" />}>
                  <input
                    type="date"
                    value={departure}
                    min={arrival || undefined}
                    onChange={(e) => setDeparture(e.target.value)}
                    className="w-full bg-transparent text-fg outline-none"
                  />
                </Field>
              </div>
              <Counter label={t("adults")} value={adults} min={1} onChange={setAdults} />
              <Counter label={t("children")} value={children} min={0} onChange={setChildren} />
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {resorts.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => setResortSlug(r.slug)}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border text-left transition",
                    resortSlug === r.slug
                      ? "border-brand-400 ring-2 ring-brand-400/40"
                      : "border-line hover:border-line",
                  )}
                >
                  <div className="relative h-28">
                    <Image
                      src={r.cardImage}
                      alt={pick(r.name, locale)}
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-900 to-transparent" />
                    {resortSlug === r.slug && (
                      <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-night-950">
                        <Check className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <div className="font-semibold text-fg">{pick(r.name, locale)}</div>
                    <div className="text-xs text-muted">
                      {pick(r.region, locale)} · ₾{r.passPrice.adult}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <Segmented
                label={t("passType")}
                value={passType}
                onChange={setPassType}
                options={[
                  { value: "passDay", label: t("passDay") },
                  { value: "pass3", label: t("pass3") },
                  { value: "pass6", label: t("pass6") },
                ]}
              />
              <Segmented
                label={t("rentals")}
                value={rental}
                onChange={setRental}
                options={[
                  { value: "rentalNone", label: t("rentalNone") },
                  { value: "rentalSki", label: t("rentalSki") },
                  { value: "rentalSnowboard", label: t("rentalSnowboard") },
                ]}
              />
              <Segmented
                label={t("lessons")}
                value={lessons}
                onChange={setLessons}
                options={[
                  { value: "lessonNone", label: t("lessonNone") },
                  { value: "lessonGroup", label: t("lessonGroup") },
                  { value: "lessonPrivate", label: t("lessonPrivate") },
                ]}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3 text-sm">
              <Review label={t("chooseResort")} value={resort ? pick(resort.name, locale) : "—"} />
              <Review
                label={t("stepDates")}
                value={`${arrival || "—"} → ${departure || "—"} · ${nights} ${t("nightsLabel")}`}
              />
              <Review label={t("guests")} value={`${adults} + ${children}`} />
              <Review label={t("passType")} value={t(passType)} />
              <Review label={t("rentals")} value={t(rental)} />
              <Review label={t("lessons")} value={t(lessons)} />
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className={step === 0 ? "invisible" : ""}
            >
              <ArrowLeft className="h-4 w-4" />
              {t("back")}
            </Button>
            {step < 3 ? (
              <Button onClick={() => canNext && setStep((s) => s + 1)}>
                {t("next")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={() => setConfirmed(true)}>
                {t("book")}
                <Check className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* live summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border border-line bg-surface/60 p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-fg">
            <Ticket className="h-5 w-5 text-brand-300" />
            {t("summary")}
          </h3>
          <dl className="mt-5 space-y-3 text-sm">
            <SummaryRow label={t("chooseResort")} value={resort ? pick(resort.name, locale) : "—"} />
            <SummaryRow
              label={t("guests")}
              value={
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-muted" />
                  {guests}
                </span>
              }
            />
            <SummaryRow label={t("nightsLabel")} value={String(nights)} />
            <div className="border-t border-line pt-3">
              <SummaryRow label={t("passesLabel")} value={`₾${passCost.toLocaleString()}`} />
              <SummaryRow label={t("rentalLabel")} value={`₾${rentalCost.toLocaleString()}`} muted />
              <SummaryRow label={t("lessonsLabel")} value={`₾${lessonCost.toLocaleString()}`} muted />
            </div>
            <div className="flex items-center justify-between border-t border-line pt-4">
              <span className="text-muted">{t("total")}</span>
              <span className="font-display text-2xl font-bold text-brand-300">
                ₾{total.toLocaleString()}
              </span>
            </div>
            {guests > 0 && total > 0 && (
              <div className="text-right text-xs text-subtle">
                ₾{Math.round(total / guests).toLocaleString()} {t("perPerson")}
              </div>
            )}
          </dl>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="block rounded-2xl border border-line bg-fg/5 p-4">
      <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted">
        <span className="text-brand-300">{icon}</span>
        {label}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Counter({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-line bg-fg/5 p-4">
      <span className="font-medium text-fg">{label}</span>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-fg/10 text-fg transition hover:bg-white/20 disabled:opacity-40"
          disabled={value <= min}
          aria-label="decrease"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-6 text-center font-semibold text-fg">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-fg/10 text-fg transition hover:bg-white/20"
          aria-label="increase"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function Segmented({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <div className="mb-2 text-sm font-medium text-muted">{label}</div>
      <div className="grid grid-cols-3 gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-xl border px-3 py-3 text-sm font-medium transition",
              value === o.value
                ? "border-brand-400 bg-brand-500/15 text-fg"
                : "border-line text-muted hover:border-line",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Review({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-fg/5 px-4 py-3">
      <span className="text-muted">{label}</span>
      <span className="font-medium text-fg">{value}</span>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  muted,
}: {
  label: string;
  value: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={muted ? "text-subtle" : "text-muted"}>{label}</span>
      <span className={muted ? "text-muted" : "font-medium text-fg"}>{value}</span>
    </div>
  );
}
