import { PrismaClient, PropertyStatus, PropertyType, Role, ListingPurpose, PossessionStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin@123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@propvista.in" },
    update: {},
    create: {
      name: "PropVista Admin",
      email: "admin@propvista.in",
      role: Role.ADMIN,
      passwordHash
    }
  });

  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  const imagesPool = {
    FLAT: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1e5250ad99?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1000&auto=format&fit=crop"
    ],
    VILLA: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop"
    ],
    PLOT: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?q=80&w=1000&auto=format&fit=crop"
    ],
    COMMERCIAL: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
    ]
  };

  const localities = [
    "Akshay Patra", "Mahal Scheme", "Ramnagaria", "NRI Colony", "Indira Gandhi Nagar",
    "Model Town", "Kalyan Nagar", "Gyan Vihar", "Manav Ashram", "Sector 23",
    "Sector 4", "CBI Colony", "RTO Office Area", "Mahal Road", "SKIT Road"
  ];

  const properties = [];

  // 1. Flats for Sale (15)
  for (let i = 1; i <= 15; i++) {
    const bhk = (i % 3) + 2; // 2, 3, 4 BHK
    const title = `${bhk}BHK ${i % 2 === 0 ? 'Premium' : 'Luxury'} Flat in Jagatpura`;
    properties.push({
      title,
      slug: generateSlug(`${title}-${i}`),
      description: `Beautiful ${bhk}BHK apartment with modern architecture, spacious rooms, and high-quality fittings in ${localities[i % localities.length]}.`,
      price: 3500000 + (i * 200000),
      listingPurpose: ListingPurpose.SALE,
      area: "Jagatpura",
      city: "Jaipur",
      locality: localities[i % localities.length],
      fullAddress: `${localities[i % localities.length]}, Jagatpura, Jaipur, Rajasthan`,
      propertyType: PropertyType.FLAT,
      possessionStatus: i % 3 === 0 ? PossessionStatus.UNDER_CONSTRUCTION : PossessionStatus.READY_TO_MOVE,
      bhk,
      sizeSqft: 1000 + (i * 50),
      amenities: ["Lift", "Security", "Gym", "Parking"],
      status: PropertyStatus.AVAILABLE,
      featured: i % 5 === 0,
      creatorId: admin.id,
      images: [{ url: imagesPool.FLAT[i % imagesPool.FLAT.length], alt: title }]
    });
  }

  // 2. Flats for Rent (10)
  for (let i = 1; i <= 10; i++) {
    const bhk = (i % 2) + 1; // 1, 2 BHK
    const title = `Fully Furnished ${bhk}BHK for Rent - ${localities[i % localities.length]}`;
    properties.push({
      title,
      slug: generateSlug(`${title}-${i}-rent`),
      description: `Excellent ${bhk}BHK rental option in Jagatpura. Fully furnished with sofa, beds, and modular kitchen.`,
      price: 12000 + (i * 1000),
      listingPurpose: ListingPurpose.RENT,
      area: "Jagatpura",
      city: "Jaipur",
      locality: localities[i % localities.length],
      fullAddress: `${localities[i % localities.length]}, Jagatpura, Jaipur`,
      propertyType: PropertyType.FLAT,
      possessionStatus: PossessionStatus.READY_TO_MOVE,
      bhk,
      sizeSqft: 600 + (i * 40),
      amenities: ["Furnished", "Water Supply", "Security"],
      status: PropertyStatus.AVAILABLE,
      featured: false,
      creatorId: admin.id,
      images: [{ url: imagesPool.FLAT[i % imagesPool.FLAT.length], alt: title }]
    });
  }

  // 3. Plots (10)
  for (let i = 1; i <= 10; i++) {
    const title = `JDA Approved ${100 + (i * 20)} Sq.Yard Plot`;
    properties.push({
      title,
      slug: generateSlug(`${title}-${i}-plot`),
      description: `Prime residential plot in ${localities[i % localities.length]}. JDA approved, loanable, and ready for construction.`,
      price: 2500000 + (i * 400000),
      listingPurpose: ListingPurpose.SALE,
      area: "Jagatpura",
      city: "Jaipur",
      locality: localities[i % localities.length],
      fullAddress: `Plot No. ${100 + i}, ${localities[i % localities.length]}, Jagatpura, Jaipur`,
      propertyType: PropertyType.PLOT,
      possessionStatus: PossessionStatus.READY_TO_MOVE,
      sizeSqft: 900 + (i * 150),
      amenities: ["Water Pipeline", "Street Light", "Boundary Wall"],
      status: PropertyStatus.AVAILABLE,
      featured: i % 3 === 0,
      creatorId: admin.id,
      images: [{ url: imagesPool.PLOT[i % imagesPool.PLOT.length], alt: title }]
    });
  }

  // 4. Villas (10)
  for (let i = 1; i <= 10; i++) {
    const bhk = (i % 2) + 4; // 4, 5 BHK
    const title = `Royal ${bhk}BHK Duplex Villa`;
    properties.push({
      title,
      slug: generateSlug(`${title}-${i}-villa`),
      description: `Experience luxury in this independent ${bhk}BHK villa in ${localities[i % localities.length]}. Private garden and servant room included.`,
      price: 15000000 + (i * 1000000),
      listingPurpose: ListingPurpose.SALE,
      area: "Jagatpura",
      city: "Jaipur",
      locality: localities[i % localities.length],
      fullAddress: `Villa ${i}, ${localities[i % localities.length]}, Jagatpura, Jaipur`,
      propertyType: PropertyType.VILLA,
      possessionStatus: PossessionStatus.READY_TO_MOVE,
      bhk,
      sizeSqft: 2500 + (i * 200),
      amenities: ["Private Garden", "Covered Parking", "Clubhouse Access"],
      status: PropertyStatus.AVAILABLE,
      featured: true,
      creatorId: admin.id,
      images: [{ url: imagesPool.VILLA[i % imagesPool.VILLA.length], alt: title }]
    });
  }

  // 5. Commercial (5)
  for (let i = 1; i <= 5; i++) {
    const title = `Prime Commercial Shop - ${localities[i % localities.length]}`;
    properties.push({
      title,
      slug: generateSlug(`${title}-${i}-comm`),
      description: `High-visibility commercial space on main road. Ideal for showroom or office.`,
      price: 5000000 + (i * 2000000),
      listingPurpose: ListingPurpose.SALE,
      area: "Jagatpura",
      city: "Jaipur",
      locality: localities[i % localities.length],
      fullAddress: `Main Road, ${localities[i % localities.length]}, Jagatpura, Jaipur`,
      propertyType: PropertyType.COMMERCIAL,
      possessionStatus: PossessionStatus.READY_TO_MOVE,
      sizeSqft: 200 + (i * 100),
      amenities: ["Parking", "Fire Safety", "Main Road Facing"],
      status: PropertyStatus.AVAILABLE,
      featured: false,
      creatorId: admin.id,
      images: [{ url: imagesPool.COMMERCIAL[i % imagesPool.COMMERCIAL.length], alt: title }]
    });
  }

  console.log(`Starting to seed ${properties.length} properties...`);

  for (const propertyData of properties) {
    const { images, ...data } = propertyData;
    
    await prisma.property.upsert({
      where: { slug: data.slug },
      update: data,
      create: {
        ...data,
        images: {
          create: images
        }
      }
    });
  }

  console.log("Seeding completed successfully with 50+ properties.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
