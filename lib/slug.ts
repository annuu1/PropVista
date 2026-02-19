import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

export async function generateUniquePropertySlug(title: string, currentId?: string) {
  const base = slugify(title);
  let slug = base;
  let suffix = 1;

  while (true) {
    const existing = await prisma.property.findUnique({
      where: { slug },
      select: { id: true }
    });

    if (!existing || existing.id === currentId) {
      return slug;
    }

    suffix += 1;
    slug = `${base}-${suffix}`;
  }
}
