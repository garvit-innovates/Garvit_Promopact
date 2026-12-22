import { z } from "zod";

const phoneRegex = /^[+]?[\d\s().-]{7,20}$/;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email cannot exceed 150 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(phoneRegex, "Please enter a valid phone number (digits, +, -, spaces allowed)."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or business name.")
    .max(150, "Company name cannot exceed 150 characters."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a clear enquiry subject.")
    .max(160, "Subject cannot exceed 160 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your enquiry.")
    .max(2500, "Message cannot exceed 2500 characters."),
});

export const exportEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(150, "Email cannot exceed 150 characters."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(150, "Company name cannot exceed 150 characters."),
  country: z
    .string()
    .trim()
    .min(2, "Please enter or select your destination country.")
    .max(100, "Country name is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number with country code.")
    .max(20, "Phone number is too long.")
    .regex(phoneRegex, "Please enter a valid phone number (digits, +, -, spaces allowed)."),
  productOfInterest: z
    .string()
    .trim()
    .min(2, "Please select a product category of interest.")
    .max(120, "Product selection is too long."),
  estimatedQuantity: z
    .string()
    .trim()
    .min(1, "Please specify an estimated order quantity or range.")
    .max(80, "Estimated quantity description is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please provide additional requirements (minimum 10 characters).")
    .max(2500, "Message cannot exceed 2500 characters."),
});

export function formatZodErrors(error) {
  const fieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (key && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
