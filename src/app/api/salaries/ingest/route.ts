import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

// 1. Company Normalization Logic
function normalizeCompany(name: string): string {
  let normalized = name.trim().toUpperCase();
  // Strip common legal suffixes
  normalized = normalized.replace(/\b(INC|LLC|LTD|CORPORATION|CORP)\b/g, '').trim();
  // Remove trailing punctuation and normalize spaces
  normalized = normalized.replace(/[,.]/g, '').replace(/\s+/g, ' ').trim();
  return normalized;
}

// 2. Level Standardization Logic (Dynamic Assignment)
function standardizeLevel(title: string): string {
  const t = title.toUpperCase();
  if (t.includes('STAFF')) return 'L6 / Staff';
  if (t.includes('PRINCIPAL')) return 'L8 / Principal';
  if (t.includes('SENIOR') || t.includes('SR')) return 'L4 / Senior';
  if (t.includes('LEAD')) return 'L5 / Lead';
  if (t.includes('JUNIOR') || t.includes('JR')) return 'L2 / Junior';
  return 'L3 / Mid'; // Default fallback
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      userId,
      companyName,
      title,
      location,
      yoeTotal,
      yoeCompany,
      baseSalary,
      stockSalary = 0, // Fallback missing to 0
      bonusSalary = 0  // Fallback missing to 0
    } = body;

    // Validate required fields
    if (!userId || !companyName || !title || !location || baseSalary === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // --- Pipeline Step 1: Normalize Company ---
    const normalizedName = normalizeCompany(companyName);
    
    const company = await prisma.company.upsert({
      where: { name: normalizedName },
      update: {},
      create: {
        name: normalizedName,
        displayName: companyName.trim(),
      }
    });

    // --- Pipeline Step 2: Dynamically Map Level ---
    const levelName = title.trim();
    const standardizedTier = standardizeLevel(levelName);

    const level = await prisma.level.upsert({
      where: {
        companyId_name: {
          companyId: company.id,
          name: levelName
        }
      },
      update: {},
      create: {
        companyId: company.id,
        name: levelName,
        standardizedTier,
      }
    });

    // --- Pipeline Step 3: Server-Side Calculations ---
    const finalBase = Number(baseSalary) || 0;
    const finalStock = Number(stockSalary) || 0;
    const finalBonus = Number(bonusSalary) || 0;
    
    // Total Comp is dynamically computed purely on backend
    const totalComp = finalBase + finalStock + finalBonus;

    // --- Pipeline Step 4: Cryptographic Deduplication ---
    // Deterministic hash template: userId:companyId:levelId:baseSalary:location
    const hashPayload = `${userId}:${company.id}:${level.id}:${finalBase}:${location.trim()}`;
    const dedupHash = crypto.createHash('sha256').update(hashPayload).digest('hex');

    // --- Pipeline Step 5: Submission Creation ---
    const submission = await prisma.salarySubmission.create({
      data: {
        userId,
        companyId: company.id,
        levelId: level.id,
        title: levelName,
        location: location.trim(),
        yoeTotal: Number(yoeTotal) || 0,
        yoeCompany: Number(yoeCompany) || 0,
        baseSalary: finalBase,
        stockSalary: finalStock,
        bonusSalary: finalBonus,
        totalComp,
        dedupHash
      }
    });

    return NextResponse.json(submission, { status: 201 });

  } catch (error: any) {
    // Pipeline Step 6: Conflict Resolution
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Conflict: This exact salary submission has already been recorded.' },
        { status: 409 }
      );
    }
    
    console.error('Ingestion Pipeline Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error during ingestion' },
      { status: 500 }
    );
  }
}
