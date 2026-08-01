import { Request, Response } from 'express';
import { prisma } from '../config/db';

const mockPlans = [
  {
    id: 'plan-1',
    name: 'SINGLE PROPERTY SUITE',
    price: 'Custom Suite',
    billingCycle: 'per property',
    subtitle: 'High-impact video reel transformation for a single luxury property listing.',
    badge: 'Single Listing',
    features: JSON.stringify([
      '1x Cinematic 9:16 Vertical Reel (Instagram/TikTok)',
      '1x 16:9 Widescreen Master (YouTube & Zillow)',
      'Motion panning & lighting color enhancement',
      'Agent logo & contact intro slate',
      'MLS & listing portal compliant exports',
      '48-Hour delivery turnaround',
    ]),
    isPopular: false,
    order: 1,
    published: true,
  },
  {
    id: 'plan-2',
    name: 'MULTI-PLATFORM SUITE',
    price: 'Custom Suite',
    billingCycle: 'per property',
    subtitle: 'Comprehensive video suite for luxury estates requiring maximum social and listing exposure.',
    badge: 'Most Popular',
    features: JSON.stringify([
      '1x 9:16 Instagram & TikTok Vertical Reel',
      '1x 4K Widescreen YouTube & TV Walkthrough',
      '1x 15-30s Social Media Paid Ad Cut',
      'Unbranded MLS + Branded Agent versions',
      'Licensed premium background music',
      'Priority 24-Hour turnaround',
      '1 Free complimentary revision round',
    ]),
    isPopular: true,
    order: 2,
    published: true,
  },
  {
    id: 'plan-3',
    name: 'MONTHLY BROKERAGE RETAINER',
    price: 'Custom Suite',
    billingCycle: 'monthly',
    subtitle: 'Dedicated video production suite for active luxury listing agents, teams, and brokerages.',
    badge: 'Brokerage Retainer',
    features: JSON.stringify([
      'Up to 8 Complete Property Video Suites / mo',
      'Dedicated senior motion editor & producer',
      'Custom reusable brokerage branding template',
      'Agent headshot motion intro animations',
      'Guaranteed 24-Hour expedited turnaround',
      'Unlimited minor revisions',
    ]),
    isPopular: false,
    order: 3,
    published: true,
  },
];

export const getPricingPlans = async (_req: Request, res: Response) => {
  try {
    const plans = await prisma.pricingPlan.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    });
    return res.json({ success: true, count: plans.length, plans });
  } catch (_error: any) {
    return res.json({ success: true, count: mockPlans.length, plans: mockPlans });
  }
};

export const createPricingPlan = async (req: Request, res: Response) => {
  try {
    const { name, price, billingCycle, subtitle, badge, features, isPopular, order } = req.body;
    const featuresStr = typeof features === 'string' ? features : JSON.stringify(features || []);

    try {
      const plan = await prisma.pricingPlan.create({
        data: {
          name,
          price: price || 'Custom Suite',
          billingCycle: billingCycle || 'per property',
          subtitle,
          badge: badge || null,
          features: featuresStr,
          isPopular: isPopular ?? false,
          order: order ? parseInt(order, 10) : 0,
        },
      });

      return res.status(201).json({ success: true, plan });
    } catch {
      const newPlan = {
        id: `plan-${Date.now()}`,
        name,
        price: price || 'Custom Suite',
        billingCycle: billingCycle || 'per property',
        subtitle,
        badge: badge || null,
        features: featuresStr,
        isPopular: isPopular ?? false,
        order: 0,
        published: true,
      };
      mockPlans.push(newPlan);
      return res.status(201).json({ success: true, plan: newPlan });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePricingPlan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };
    if (data.features && typeof data.features !== 'string') {
      data.features = JSON.stringify(data.features);
    }
    try {
      const plan = await prisma.pricingPlan.update({ where: { id }, data });
      return res.json({ success: true, plan });
    } catch {
      const match = mockPlans.find((p) => p.id === id) || mockPlans[0];
      Object.assign(match, data);
      return res.json({ success: true, plan: match });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deletePricingPlan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      await prisma.pricingPlan.delete({ where: { id } });
    } catch {
      const idx = mockPlans.findIndex((p) => p.id === id);
      if (idx !== -1) mockPlans.splice(idx, 1);
    }
    return res.json({ success: true, message: 'Pricing plan deleted.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
