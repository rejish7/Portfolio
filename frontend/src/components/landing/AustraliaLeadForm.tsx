"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trackFormStart, trackFormSubmit, trackLead } from "@/lib/tracking";
import { cn } from "@/lib/utils";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const UTM_STORAGE_KEY = "au-landing-utm";

type UtmParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;

function readUtmParams(): UtmParams {
  const params = new URLSearchParams(window.location.search);
  const found: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) found[key] = value.slice(0, 200);
  }
  try {
    if (Object.keys(found).length > 0) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
      return found;
    }
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as UtmParams) : {};
  } catch {
    return found;
  }
}

/**
 * Sends to the existing contact API (POST /api/contact), which stores the
 * submission in MongoDB (`contacts`) and emails the owner + a confirmation
 * to the lead. The human-readable `message` is composed for the email,
 * and the structured fields are stored alongside it in the database.
 */
function buildLeadMessage(fields: {
  businessType: string;
  requirement: string;
  existingUrl: string;
  details: string;
  utm: UtmParams;
}) {
  const lines = [
    "Website quote request — Australia landing page",
    "",
    `Business type: ${fields.businessType}`,
    `Requirement: ${fields.requirement}`,
    `Existing website: ${fields.existingUrl.trim() || "None provided"}`,
    "",
    "Project details:",
    fields.details.trim() || "Not provided",
    "",
    "Package acknowledgement: I understand the Business Website Launch package starts at US$500 (one-time) and final pricing depends on project requirements.",
  ];

  const utmLine = UTM_KEYS.filter((key) => fields.utm[key])
    .map((key) => `${key}=${fields.utm[key]}`)
    .join("  ");
  if (utmLine) lines.push("", `Campaign parameters: ${utmLine}`);

  return lines.join("\n");
}

const labelClass = "block text-sm font-medium mb-2";
const requiredMark = (
  <span aria-hidden className="text-destructive">
    *
  </span>
);

export function AustraliaLeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [requirement, setRequirement] = useState("New Website");
  const [existingUrl, setExistingUrl] = useState("");
  const [details, setDetails] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const utmRef = useRef<UtmParams>({});
  const leadTrackedRef = useRef(false);
  const formStartedRef = useRef(false);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    utmRef.current = readUtmParams();
  }, []);

  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus();
  }, [status]);

  const handleFirstInteraction = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackFormStart();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    // Honeypot filled = bot. Show the success state without submitting.
    if (honeypot.trim()) {
      setStatus("success");
      return;
    }

    trackFormSubmit();
    setStatus("loading");

    let success = false;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: buildLeadMessage({
            businessType: businessType.trim(),
            requirement,
            existingUrl,
            details,
            utm: utmRef.current,
          }),
          source: "website-development-australia",
          businessType: businessType.trim(),
          requirement,
          existingUrl: existingUrl.trim(),
          details: details.trim(),
          utm: utmRef.current,
          website: honeypot,
        }),
      });
      success = response.ok;
    } catch {
      success = false;
    }

    if (success) {
      setStatus("success");
      if (!leadTrackedRef.current) {
        leadTrackedRef.current = true;
        trackLead();
      }
    } else {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-green-500/20 bg-green-500/10 p-6 text-center sm:p-8"
      >
        <CheckCircle2
          className="mx-auto mb-4 h-10 w-10 text-green-600 dark:text-green-400"
          aria-hidden
        />
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="text-xl font-semibold outline-none"
        >
          Thanks{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""} — your
          quote request has been received.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          I&apos;ll reply to your email with a clear, personalised quote for
          your business website. The Business Website Launch package starts
          at US$500 one-time; your exact price depends on your project
          requirements.
        </p>
      </div>
    );
  }

  const disabled = status === "loading";

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={handleFirstInteraction}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="au-name" className={labelClass}>
            Full name{requiredMark}
          </label>
          <Input
            id="au-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="e.g. Sarah Thompson"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={disabled}
          />
        </div>
        <div>
          <label htmlFor="au-email" className={labelClass}>
            Email address{requiredMark}
          </label>
          <Input
            id="au-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@yourbusiness.com.au"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={disabled}
          />
        </div>
      </div>

      <div>
        <label htmlFor="au-business-type" className={labelClass}>
          Business type{requiredMark}
        </label>
        <Input
          id="au-business-type"
          name="businessType"
          type="text"
          required
          maxLength={120}
          list="au-business-types"
          placeholder="e.g. Plumbing, cleaning, landscaping"
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          disabled={disabled}
        />
        <datalist id="au-business-types">
          <option value="Plumber / Electrician" />
          <option value="Cleaning business" />
          <option value="Landscaping services" />
          <option value="Other local service business" />
        </datalist>
      </div>

      <fieldset>
        <legend className={labelClass}>
          Website requirement{requiredMark}
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {["New Website", "Website Redesign"].map((option) => {
            const id = `au-req-${option.toLowerCase().replace(/\s+/g, "-")}`;
            const selected = requirement === option;
            return (
              <div key={option}>
                <input
                  id={id}
                  type="radio"
                  name="requirement"
                  value={option}
                  required
                  checked={selected}
                  onChange={() => setRequirement(option)}
                  disabled={disabled}
                  className="peer sr-only"
                />
                <label
                  htmlFor={id}
                  className={cn(
                    "flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
                    selected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-input bg-background/80 text-foreground/80 hover:border-primary/50"
                  )}
                >
                  {option}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="au-existing-url" className={labelClass}>
          Existing website URL{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <Input
          id="au-existing-url"
          name="existingUrl"
          type="text"
          inputMode="url"
          autoComplete="off"
          maxLength={300}
          placeholder="https://yourbusiness.com.au"
          value={existingUrl}
          onChange={(e) => setExistingUrl(e.target.value)}
          disabled={disabled}
        />
      </div>

      <div>
        <label htmlFor="au-details" className={labelClass}>
          Project details{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <Textarea
          id="au-details"
          name="details"
          rows={4}
          maxLength={2000}
          placeholder="Tell me briefly about your business, the services you offer, and anything you'd like on the website."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          disabled={disabled}
        />
      </div>

      {/* Honeypot — off-screen, removed from tab order and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="au-website-field">Website</label>
        <input
          id="au-website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-border bg-accent/50 p-4">
        <input
          id="au-ack"
          type="checkbox"
          required
          checked={acknowledged}
          onChange={(e) => setAcknowledged(e.target.checked)}
          disabled={disabled}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-primary"
        />
        <label htmlFor="au-ack" className="cursor-pointer text-sm leading-relaxed">
          I understand the Business Website Launch package starts at{" "}
          <strong>US$500 one-time</strong>, and final pricing depends on my
          project requirements.
        </label>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-destructive"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p className="text-sm leading-relaxed">
            Sorry, your request couldn&apos;t be sent. Please check your
            details and try again, or email me directly at{" "}
            <a
              href="mailto:contact@rejishkhanal.com.np"
              className="font-medium underline underline-offset-4"
            >
              contact@rejishkhanal.com.np
            </a>
            .
          </p>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={disabled}>
        {status === "loading" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
            Sending your request…
          </>
        ) : (
          <>
            Get My Free Quote
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </>
        )}
      </Button>

      <p className="text-center text-sm leading-relaxed text-muted-foreground">
        Your details are used only to prepare your quote and reply to your
        enquiry, as described in the{" "}
        <Link
          href="/privacy-policy"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          privacy policy
        </Link>
        . Prefer email? Write to{" "}
        <a
          href="mailto:contact@rejishkhanal.com.np"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          contact@rejishkhanal.com.np
        </a>
        .
      </p>
    </form>
  );
}
