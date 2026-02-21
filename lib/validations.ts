import { ListingPurpose, PossessionStatus, PropertyStatus, PropertyType } from "@prisma/client";
import { z } from "zod";

export const propertySchema = z
  .object({
    title: z.string().min(10, "Title must be at least 10 characters"),
    description: z.string().min(50, "Description must be at least 50 characters"),
    price: z.coerce.number().int().positive("Price must be greater than 0"),
    area: z.string().min(2, "Area is required"),
    city: z.string().min(2, "City is required"),
    locality: z.string().min(2, "Locality is required"),
    fullAddress: z.string().min(10, "Full address must be at least 10 characters"),
    listingPurpose: z.nativeEnum(ListingPurpose).default(ListingPurpose.SALE),
    propertyType: z.nativeEnum(PropertyType),
    possessionStatus: z.nativeEnum(PossessionStatus).optional().nullable(),
    isReraVerified: z.boolean().default(false),
    manualTags: z.array(z.string().min(2).max(20)).max(6, "Maximum 6 manual tags are allowed").default([]),
    priceLabel: z.string().max(25, "Price label should be 25 characters max").optional().nullable(),
    bhk: z.coerce.number().int().min(1, "BHK must be at least 1").max(10, "BHK cannot exceed 10").optional().nullable(),
    sizeSqft: z.coerce.number().int().positive("Size must be greater than 0").optional().nullable(),
    amenities: z.array(z.string().min(2)).min(1, "At least one amenity is required"),
    latitude: z.coerce.number().optional().nullable(),
    longitude: z.coerce.number().optional().nullable(),
    status: z.nativeEnum(PropertyStatus),
    featured: z.boolean().default(false),
    seoMetaTitle: z.string().max(70, "Meta title should be 70 characters max").optional().nullable(),
    seoMetaDescription: z.string().max(160, "Meta description should be 160 characters max").optional().nullable(),
    imageUrls: z.array(z.string().url("Each image URL must be valid")).min(1, "At least one image URL is required"),
    imageAlts: z.array(z.string().min(3, "Image alt text must be at least 3 characters")).min(1, "At least one image alt is required")
  })
  .superRefine((data, ctx) => {
    if (data.imageUrls.length !== data.imageAlts.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["imageAlts"],
        message: "Each image must have matching alt text"
      });
    }
  });

export const enquirySchema = z.object({
  propertyId: z.string().optional(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Phone must be a valid 10-digit Indian mobile number"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

export const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").optional().or(z.literal("")),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Phone must be a valid 10-digit Indian mobile number")
});

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8).regex(/(?=.*[A-Z])(?=.*[0-9])/, "Use one uppercase and one number")
});
