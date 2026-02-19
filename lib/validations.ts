import { PropertyStatus, PropertyType } from "@prisma/client";
import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(10),
  description: z.string().min(50),
  price: z.coerce.number().int().positive(),
  area: z.string().min(2),
  city: z.string().min(2),
  locality: z.string().min(2),
  fullAddress: z.string().min(10),
  propertyType: z.nativeEnum(PropertyType),
  bhk: z.coerce.number().int().min(1).max(10).optional().nullable(),
  sizeSqft: z.coerce.number().int().positive().optional().nullable(),
  amenities: z.array(z.string().min(2)).min(1),
  latitude: z.coerce.number().optional().nullable(),
  longitude: z.coerce.number().optional().nullable(),
  status: z.nativeEnum(PropertyStatus),
  featured: z.boolean().default(false),
  seoMetaTitle: z.string().max(70).optional().nullable(),
  seoMetaDescription: z.string().max(160).optional().nullable(),
  imageUrls: z.array(z.string().url()).min(1),
  imageAlts: z.array(z.string().min(3)).min(1)
});

export const enquirySchema = z.object({
  propertyId: z.string().optional(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  message: z.string().min(10)
});

export const signUpSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8).regex(/(?=.*[A-Z])(?=.*[0-9])/, "Use one uppercase and one number")
});
