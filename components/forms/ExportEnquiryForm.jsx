"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2, Globe2 } from "lucide-react";
import { exportEnquirySchema } from "@/lib/validations";
import { PRODUCTS } from "@/data/products";
import { Button } from "@/components/common/Button";

export function ExportEnquiryForm({ initialProduct = "" }) {
  const validInitialProduct = PRODUCTS.some((p) => p.name === initialProduct)
    ? initialProduct
    : "";

  const [submitState, setSubmitState] = useState({
    status: "idle",
    message: "",
    referenceId: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(exportEnquirySchema),
    defaultValues: {
      fullName: "",
      businessEmail: "",
      companyName: "",
      country: "",
      phone: "",
      productOfInterest: validInitialProduct,
      estimatedQuantity: "",
      message: "",
    },
  });

  const onSubmit = async (values) => {
    setSubmitState({ status: "idle", message: "", referenceId: "" });

    try {
      const response = await fetch("/api/export-enquiry", {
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
            "Could not process your export enquiry right now. Please try again shortly.",
          referenceId: "",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: data.message,
        referenceId: data.referenceId || "",
      });
      reset({
        fullName: "",
        businessEmail: "",
        companyName: "",
        country: "",
        phone: "",
        productOfInterest: "",
        estimatedQuantity: "",
        message: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while submitting your export enquiry. Please check your connection and try again.",
        referenceId: "",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-white/[0.12] bg-[#0D131D] p-6 sm:p-8 shadow-luxury"
    >
      <div className="mb-6">
        <h2 className="display-title text-3xl text-[#F5F7FA]">
          Export Procurement Form
        </h2>
        <p className="mt-1.5 text-sm text-[#A0AAB8]">
          Share your destination country, product line, and volume estimate.
          All fields marked <span className="text-[#398BFF]">*</span> are
          required.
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
                Export enquiry submitted successfully
              </p>
              <p className="text-xs leading-relaxed text-emerald-100/90">
                {submitState.message}
              </p>
              {submitState.referenceId && (
                <p className="pt-1 font-mono text-xs text-emerald-300">
                  Export Reference ID: {submitState.referenceId}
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
              <p className="font-semibold text-rose-200">
                Export submission failed
              </p>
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
            htmlFor="export-fullName"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
          >
            Full Name <span className="text-[#398BFF]">*</span>
          </label>
          <input
            id="export-fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className="input-field"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="export-businessEmail"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
          >
            Business Email <span className="text-[#398BFF]">*</span>
          </label>
          <input
            id="export-businessEmail"
            type="email"
            autoComplete="email"
            placeholder="procurement@company.com"
            aria-invalid={Boolean(errors.businessEmail)}
            className="input-field"
            {...register("businessEmail")}
          />
          {errors.businessEmail && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.businessEmail.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="export-companyName"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
          >
            Company Name <span className="text-[#398BFF]">*</span>
          </label>
          <input
            id="export-companyName"
            type="text"
            autoComplete="organization"
            placeholder="Importing company or distributor"
            aria-invalid={Boolean(errors.companyName)}
            className="input-field"
            {...register("companyName")}
          />
          {errors.companyName && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.companyName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="export-country"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
          >
            Country <span className="text-[#398BFF]">*</span>
          </label>
          <input
            id="export-country"
            type="text"
            autoComplete="country-name"
            placeholder="Destination country"
            aria-invalid={Boolean(errors.country)}
            className="input-field"
            {...register("country")}
          />
          {errors.country && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.country.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="export-phone"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
          >
            Phone Number <span className="text-[#398BFF]">*</span>
          </label>
          <input
            id="export-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+CountryCode Phone"
            aria-invalid={Boolean(errors.phone)}
            className="input-field"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="export-product"
            className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
          >
            Product of Interest <span className="text-[#398BFF]">*</span>
          </label>
          <select
            id="export-product"
            aria-invalid={Boolean(errors.productOfInterest)}
            className="input-field"
            {...register("productOfInterest")}
          >
            <option value="">Select a product category</option>
            {PRODUCTS.map((product) => (
              <option key={product.slug} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value="Mixed Container / Multiple Lines">
              Mixed Container / Multiple Lines
            </option>
          </select>
          {errors.productOfInterest && (
            <p className="mt-1.5 text-xs text-rose-400">
              {errors.productOfInterest.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="export-quantity"
          className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
        >
          Estimated Quantity <span className="text-[#398BFF]">*</span>
        </label>
        <input
          id="export-quantity"
          type="text"
          placeholder="e.g., 500 units / 20ft FCL mixed order"
          aria-invalid={Boolean(errors.estimatedQuantity)}
          className="input-field"
          {...register("estimatedQuantity")}
        />
        {errors.estimatedQuantity && (
          <p className="mt-1.5 text-xs text-rose-400">
            {errors.estimatedQuantity.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="export-message"
          className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-[#C6CFDA]"
        >
          Additional Requirements / Message{" "}
          <span className="text-[#398BFF]">*</span>
        </label>
        <textarea
          id="export-message"
          rows={5}
          placeholder="Include target vehicle models, colour preferences, packaging needs, or target delivery port..."
          aria-invalid={Boolean(errors.message)}
          className="input-field resize-y"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-400">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-[#6E7B8D]">
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy" className="text-[#398BFF] hover:underline">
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
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>Submit Export Enquiry</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
