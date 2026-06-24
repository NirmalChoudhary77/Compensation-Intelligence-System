import { prisma } from '../src/lib/prisma';
import crypto from 'crypto';

// Helper to compute dedupHash deterministically
function getDedupHash(userId: string, companyId: string, levelId: string, baseSalary: number, location: string): string {
  const hashPayload = `${userId}:${companyId}:${levelId}:${baseSalary}:${location.trim()}`;
  return crypto.createHash('sha256').update(hashPayload).digest('hex');
}

async function main() {
  console.log("Starting database seeding (Indian Tech Ecosystem)...");

  // 1. Create seed user
  const user = await prisma.user.upsert({
    where: { email: 'seed.user@example.com' },
    update: {},
    create: {
      email: 'seed.user@example.com',
    },
  });
  console.log(`Created seed user: ${user.email}`);

  // 2. Indian Tech Ecosystem Data definition
  const seedData = [
    {
      companyName: 'TCS',
      displayName: 'Tata Consultancy Services',
      levelName: 'Ninja',
      standardizedTier: 'L2 / Junior',
      title: 'Associate Software Engineer',
      location: 'Bengaluru, India',
      yoeTotal: 1,
      yoeCompany: 1,
      baseSalary: 360000,
      stockSalary: 0,
      bonusSalary: 40000,
    },
    {
      companyName: 'TCS',
      displayName: 'Tata Consultancy Services',
      levelName: 'Digital',
      standardizedTier: 'L3 / Mid',
      title: 'Systems Engineer',
      location: 'Pune, India',
      yoeTotal: 3,
      yoeCompany: 2,
      baseSalary: 700000,
      stockSalary: 0,
      bonusSalary: 50000,
    },
    {
      companyName: 'TCS',
      displayName: 'Tata Consultancy Services',
      levelName: 'Innovator',
      standardizedTier: 'L4 / Senior',
      title: 'Senior Systems Engineer',
      location: 'Hyderabad, India',
      yoeTotal: 6,
      yoeCompany: 3,
      baseSalary: 1200000,
      stockSalary: 50000,
      bonusSalary: 100000,
    },
    {
      companyName: 'Flipkart',
      displayName: 'Flipkart',
      levelName: 'SDE 1',
      standardizedTier: 'L3 / Mid',
      title: 'Software Development Engineer I',
      location: 'Bengaluru, India',
      yoeTotal: 2,
      yoeCompany: 1,
      baseSalary: 1800000,
      stockSalary: 300000,
      bonusSalary: 200000,
    },
    {
      companyName: 'Flipkart',
      displayName: 'Flipkart',
      levelName: 'SDE 2',
      standardizedTier: 'L4 / Senior',
      title: 'Software Development Engineer II',
      location: 'Bengaluru, India',
      yoeTotal: 5,
      yoeCompany: 2,
      baseSalary: 2800000,
      stockSalary: 600000,
      bonusSalary: 300000,
    },
    {
      companyName: 'Flipkart',
      displayName: 'Flipkart',
      levelName: 'SDE 3',
      standardizedTier: 'L5 / Lead',
      title: 'Software Development Engineer III',
      location: 'Bengaluru, India',
      yoeTotal: 9,
      yoeCompany: 3,
      baseSalary: 4200000,
      stockSalary: 1200000,
      bonusSalary: 500000,
    },
    {
      companyName: 'Zomato',
      displayName: 'Zomato',
      levelName: 'SDE 1',
      standardizedTier: 'L3 / Mid',
      title: 'Software Engineer I',
      location: 'Gurugram, India',
      yoeTotal: 2,
      yoeCompany: 1,
      baseSalary: 1600000,
      stockSalary: 200000,
      bonusSalary: 150000,
    },
    {
      companyName: 'Zomato',
      displayName: 'Zomato',
      levelName: 'SDE 2',
      standardizedTier: 'L4 / Senior',
      title: 'Software Engineer II',
      location: 'Gurugram, India',
      yoeTotal: 6,
      yoeCompany: 2,
      baseSalary: 2600000,
      stockSalary: 500000,
      bonusSalary: 250000,
    },
    {
      companyName: 'Zomato',
      displayName: 'Zomato',
      levelName: 'Principal SDE',
      standardizedTier: 'L6 / Staff',
      title: 'Principal Software Engineer',
      location: 'Gurugram, India',
      yoeTotal: 12,
      yoeCompany: 4,
      baseSalary: 5000000,
      stockSalary: 2000000,
      bonusSalary: 600000,
    },
    {
      companyName: 'Google India',
      displayName: 'Google India',
      levelName: 'L3',
      standardizedTier: 'L3 / Mid',
      title: 'Software Engineer III',
      location: 'Bengaluru, India',
      yoeTotal: 2,
      yoeCompany: 1,
      baseSalary: 2200000,
      stockSalary: 800000,
      bonusSalary: 300000,
    },
    {
      companyName: 'Google India',
      displayName: 'Google India',
      levelName: 'L4',
      standardizedTier: 'L4 / Senior',
      title: 'Software Engineer IV',
      location: 'Bengaluru, India',
      yoeTotal: 5,
      yoeCompany: 2,
      baseSalary: 3200000,
      stockSalary: 1500000,
      bonusSalary: 450000,
    },
    {
      companyName: 'Google India',
      displayName: 'Google India',
      levelName: 'L5',
      standardizedTier: 'L5 / Lead',
      title: 'Senior Software Engineer',
      location: 'Bengaluru, India',
      yoeTotal: 8,
      yoeCompany: 3,
      baseSalary: 4800000,
      stockSalary: 2800000,
      bonusSalary: 700000,
    },
    {
      companyName: 'Google India',
      displayName: 'Google India',
      levelName: 'L6',
      standardizedTier: 'L6 / Staff',
      title: 'Staff Software Engineer',
      location: 'Bengaluru, India',
      yoeTotal: 13,
      yoeCompany: 4,
      baseSalary: 7200000,
      stockSalary: 5000000,
      bonusSalary: 1100000,
    },
  ];

  for (const item of seedData) {
    // A. Upsert Company
    const normalizedName = item.companyName.toUpperCase();
    const company = await prisma.company.upsert({
      where: { name: normalizedName },
      update: {},
      create: {
        name: normalizedName,
        displayName: item.displayName,
      },
    });

    // B. Upsert Level
    const level = await prisma.level.upsert({
      where: {
        companyId_name: {
          companyId: company.id,
          name: item.levelName,
        },
      },
      update: {},
      create: {
        companyId: company.id,
        name: item.levelName,
        standardizedTier: item.standardizedTier,
      },
    });

    // C. Calculate totalComp
    const totalComp = item.baseSalary + item.stockSalary + item.bonusSalary;

    // D. Compute unique hash
    const dedupHash = getDedupHash(user.id, company.id, level.id, item.baseSalary, item.location);

    // E. Create/Update Submission
    await prisma.salarySubmission.upsert({
      where: { dedupHash },
      update: {},
      create: {
        userId: user.id,
        companyId: company.id,
        levelId: level.id,
        title: item.title,
        location: item.location,
        yoeTotal: item.yoeTotal,
        yoeCompany: item.yoeCompany,
        baseSalary: item.baseSalary,
        stockSalary: item.stockSalary,
        bonusSalary: item.bonusSalary,
        totalComp,
        dedupHash,
      },
    });
  }

  console.log("Seeding of Indian Tech Ecosystem completed successfully.");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
