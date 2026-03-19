"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";
import { useEffect, useId, useMemo, useState } from "react";

export function JoinModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const titleId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const canSubmit = useMemo(() => {
    return name.trim().length >= 2 && contact.trim().length >= 4;
  }, [name, contact]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) return;
    setSubmitted(false);
    setName("");
    setContact("");
    setMessage("");
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        className="absolute inset-0 bg-black/70"
        aria-label="Close"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg rounded-3xl border border-orange-400/25 bg-[#0b0b0b] p-5 shadow-[0_0_0_1px_rgba(255,138,0,0.18),0_0_40px_rgba(255,138,0,0.16),0_30px_100px_rgba(0,0,0,0.75)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div
              id={titleId}
              className="text-lg font-semibold tracking-tight text-white"
            >
              {t(lang, "joinTitle")}
            </div>
            <div className="mt-1 text-sm text-zinc-400">
              {t(lang, "joinSubtitle")}
            </div>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/30 text-zinc-200 hover:border-orange-400/40"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {!submitted ? (
          <form
            className="mt-5 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!canSubmit) return;
              setSubmitted(true);
            }}
          >
            <label className="block">
              <div className="mb-1 text-xs text-zinc-400">
                {t(lang, "name")}
              </div>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-orange-400/40"
                placeholder={t(lang, "name")}
              />
            </label>

            <label className="block">
              <div className="mb-1 text-xs text-zinc-400">
                {t(lang, "contact")}
              </div>
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="h-11 w-full rounded-xl border border-white/10 bg-black/30 px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-orange-400/40"
                placeholder={t(lang, "contactPlaceholder")}
              />
            </label>

            <label className="block">
              <div className="mb-1 text-xs text-zinc-400">
                {t(lang, "noteOptional")}
              </div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-28 w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-orange-400/40"
                placeholder={t(lang, "notePlaceholder")}
              />
            </label>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-white/10 bg-black/30 px-4 text-sm font-medium text-zinc-200 hover:border-orange-400/30"
              >
                {t(lang, "cancel")}
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#ff8a00] px-5 text-sm font-semibold text-black shadow-[0_0_22px_rgba(255,138,0,0.22)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t(lang, "submit")}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <div className="text-sm font-semibold text-white">
                {t(lang, "submitted")}
              </div>
              <div className="mt-1 text-sm text-zinc-400">
                {t(lang, "submittedDesc")}
              </div>
              <div className="mt-3 text-xs text-zinc-500">
                {t(lang, "name")}：{name || "-"}；{t(lang, "contact")}：
                {contact || "-"}
              </div>
              {message.trim() ? (
                <div className="mt-2 text-xs text-zinc-500">
                  {t(lang, "noteOptional")}：{message}
                </div>
              ) : null}
            </div>
            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#ff8a00] px-5 text-sm font-semibold text-black shadow-[0_0_22px_rgba(255,138,0,0.22)]"
              >
                {t(lang, "close")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

