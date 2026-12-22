"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
} from "lucide-react";
import { contactSchema } from "@/lib/validations";
import { Button } from "@/components/common/Button";

export function ContactForm({ initialSubject = "", initialProduct = "" }) {
  const defaultSubject =
    initialSubject ||
    (initialProduct ? `Product Enquiry: ${initialProduct}` : "");

  const [submitState, setSubmitState] = useState({
    status: "idle", // idle | success | error
    message: "",
    referenceId: "",
    mode: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: defaultSubject,
      message: initialProduct
        ? `Hello Poonam Industries team, I would like details regarding ${initialProduct}.`
        : "",
    },
  });

  const onSubmit = async (values) => {
    setSubmitState({ status: "idle", message: "", referenceId: "", mode: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        if (data?.errors && typeof data.errors === "object") {
          Object.entries(data.errors).forEach(([field, msg]) => {
            setError(field, { type: "server", message: String(msg) });
          });
        }
        setSubmitState({
          status: "error",
          message:
            data?.message ||
            "Unable to submit your enquiry right now. Please try again or call us directly.",
          referenceId: "",
          mode: "",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: data.message,
        referenceId: data.referenceId || "",
        mode: data.mode || "",
      });
      reset({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "A network error occurred while sending your enquiry. Please check your connection and try again.",
        referenceId: "",
        mode: "",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-white/[0.12] bg-[#15191E] p-6 sm:p-8 shadow-luxury"
    >
      <div className="mb-6">
        <h2 className="display-title text-3xl text-[#F5F7F9]">
          Send a Business Enquiry
        </h2>
        <p className="mt-1.5 text-sm text-[#9AA3AE]">
          Fields marked with <span className="text-[#B2DC24]">*</span> are
          required. Our Delhi team will respond promptly.
        </p>
      </div>

      {submitState.status === "success" && (
        <div
          role="status"
          className="mb-6 border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-semibold text-emerald-200">
                Enquiry submitted successfully
              </p>
              <p className="text-xs leading-relaxed text-emerald-100/90">
                {submitState.message}
              </p>
              {submitState.referenceId && (
                <p className="pt-1 font-mono text-xs text-emerald-300">
                  Reference ID: {submitState.referenceId}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {submitState.status === "error" && (
        <div
          role="alert"
          className="mb-6 border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-100"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-rose-200">Submission failed</p>
              <p className="mt-0.5 text-xs text-rose-100/90">
                {submitState.message}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C8D0DC]"
          >
            Full Name <span className="text-[#B2DC24]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className="input-field"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C8D0DC]"
          >
            Email Address <span className="text-[#B2DC24]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className="input-field"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C8D0DC]"
          >
            Phone Number <span className="text-[#B2DC24]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            className="input-field"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C8D0DC]"
          >
            Company Name <span className="text-[#B2DC24]">*</span>
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            placeholder="Your company or dealership"
            aria-invalid={Boolean(errors.company)}
            className="input-field"
            {...register("company")}
          />
          {errors.company && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.company.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C8D0DC]"
        >
          Subject <span className="text-[#B2DC24]">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="e.g., Wholesale Enquiry for Headlight Visors & Mudguards"
          aria-invalid={Boolean(errors.subject)}
          className="input-field"
          {...register("subject")}
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.subject.message}</p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C8D0DC]"
        >
          Message <span className="text-[#B2DC24]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Share required product lines, compatible models, approximate quantities, or questions..."
          aria-invalid={Boolean(errors.message)}
          className="input-field resize-y"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-[#6E7782]">
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy" className="text-[#B2DC24] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Enquiry</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
