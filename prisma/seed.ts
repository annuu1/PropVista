import { PrismaClient, PropertyStatus, PropertyType, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin@123", 12);

  await prisma.user.upsert({
    where: { email: "admin@propvista.in" },
    update: {},
    create: {
      name: "PropVista Admin",
      email: "admin@propvista.in",
      role: Role.ADMIN,
      passwordHash
    }
  });

  await prisma.property.createMany({
    data: [
      {
        title: "3BHK Premium Flat in Jagatpura Jaipur",
        slug: "3bhk-flat-jagatpura-jaipur",
        description: "Spacious premium flat near Akshay Patra Chauraha with clubhouse and modern amenities.",
        price: 8500000,
        area: "Jagatpura",
        city: "Jaipur",
        locality: "Akshay Patra",
        fullAddress: "Near Akshay Patra Chauraha, Jagatpura, Jaipur, Rajasthan",
        propertyType: PropertyType.FLAT,
        bhk: 3,
        sizeSqft: 1650,
        amenities: ["Clubhouse", "Power Backup", "Security", "Lift"],
        latitude: 26.823,
        longitude: 75.861,
        status: PropertyStatus.AVAILABLE,
        featured: true,
        seoMetaTitle: "3BHK Flat in Jagatpura Jaipur | PropVista",
        seoMetaDescription: "Explore a premium 3BHK flat in Jagatpura Jaipur near Akshay Patra with top amenities."
      },
      {
        title: "Residential Plot in Jagatpura Jaipur",
        slug: "residential-plot-jagatpura-jaipur",
        description: "JDA-approved residential plot with strong rental and resale potential in Jagatpura.",
        price: 5400000,
        area: "Jagatpura",
        city: "Jaipur",
        locality: "Jagatpura",
        fullAddress: "Sector 4, Jagatpura, Jaipur, Rajasthan",
        propertyType: PropertyType.PLOT,
        sizeSqft: 1800,
        amenities: ["Gated Entry", "Wide Roads", "Parks"],
        latitude: 26.82,
        longitude: 75.85,
        status: PropertyStatus.AVAILABLE,
        featured: true,
        seoMetaTitle: "Plots in Jagatpura Jaipur | PropVista",
        seoMetaDescription: "Buy residential plots in Jagatpura Jaipur with legal clarity and strong growth potential."
      }
    ],
    skipDuplicates: true
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
