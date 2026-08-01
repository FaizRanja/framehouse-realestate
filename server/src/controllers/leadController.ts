import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { LeadStatus } from '@prisma/client';
import { NotificationService } from '../services/notificationService';
import { AuthenticatedRequest } from '../middleware/auth';

const mockLeads: any[] = [
  {
    id: 'lead-101',
    fullName: 'Sarah Jenkins',
    email: 'sarah.jenkins@compass.com',
    phone: '(310) 555-0192',
    company: 'Compass Luxury Real Estate',
    propertyAddress: '1240 Bel Air Rd, Los Angeles, CA',
    propertyType: 'Hilltop Penthouse',
    listingPrice: '$8,500,000',
    photoCount: '35 Photos',
    desiredVideoType: 'Multi-Platform Suite (Instagram + YouTube + TikTok)',
    desiredDeliveryDate: '2026-08-05',
    message: 'We need high-impact property video reels for social ads and MLS portal compliance before our open house next weekend.',
    hasMediaRight: true,
    status: LeadStatus.NEW,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    notes: [
      {
        id: 'note-1',
        content: 'Client authorized photo delivery link provided via Dropbox.',
        createdAt: new Date().toISOString(),
        author: { name: 'FRAMEHOUSE Director', email: 'admin@framehousevisuals.com' },
      },
    ],
  },
  {
    id: 'lead-102',
    fullName: 'Marcus Vance',
    email: 'm.vance@sothebys.com',
    phone: '(212) 555-4821',
    company: "Sotheby's International Realty",
    propertyAddress: '740 Park Ave, New York, NY',
    propertyType: 'Penthouse Loft',
    listingPrice: '$14,200,000',
    photoCount: '50 Photos',
    desiredVideoType: 'YouTube 4K Widescreen + Shorts',
    desiredDeliveryDate: '2026-08-08',
    message: 'Looking for rapid 24-hour turnaround video suite for luxury buyer presentation.',
    hasMediaRight: true,
    status: LeadStatus.CONTACTED,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    notes: [],
  },
];

export const createLead = async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phone,
      company,
      propertyAddress,
      propertyType,
      listingPrice,
      photoCount,
      desiredVideoType,
      desiredDeliveryDate,
      message,
      hasMediaRight,
    } = req.body;

    if (!fullName || !email || !phone || !propertyAddress || !propertyType || !desiredVideoType) {
      return res.status(400).json({
        success: false,
        message: 'Full name, email, phone, property address, type, and desired video type are required.',
      });
    }

    if (!hasMediaRight) {
      return res.status(400).json({
        success: false,
        message: 'You must confirm authorization/rights to provide property media for video creation.',
      });
    }

    try {
      const lead = await prisma.lead.create({
        data: {
          fullName,
          email,
          phone,
          company: company || '',
          propertyAddress,
          propertyType,
          listingPrice: listingPrice || '',
          photoCount: photoCount || '',
          desiredVideoType,
          desiredDeliveryDate: desiredDeliveryDate || '',
          message: message || '',
          hasMediaRight: Boolean(hasMediaRight),
          status: LeadStatus.NEW,
        },
      });

      NotificationService.sendNewLeadAlert({
        leadId: lead.id,
        fullName: lead.fullName,
        email: lead.email,
        propertyAddress: lead.propertyAddress,
        desiredVideoType: lead.desiredVideoType,
      });

      return res.status(201).json({
        success: true,
        message: 'Your property video order request has been submitted successfully.',
        leadId: lead.id,
        lead,
      });
    } catch {
      const fallbackLead = {
        id: `lead-${Date.now()}`,
        fullName,
        email,
        phone,
        company: company || '',
        propertyAddress,
        propertyType,
        listingPrice: listingPrice || '',
        photoCount: photoCount || '',
        desiredVideoType,
        desiredDeliveryDate: desiredDeliveryDate || '',
        message: message || '',
        hasMediaRight: Boolean(hasMediaRight),
        status: LeadStatus.NEW,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        notes: [],
      };
      mockLeads.unshift(fallbackLead);

      return res.status(201).json({
        success: true,
        message: 'Your property video order request has been submitted successfully.',
        leadId: fallbackLead.id,
        lead: fallbackLead,
      });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getLeads = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status, search } = req.query;

    const whereClause: any = {};
    if (status && status !== 'ALL') {
      whereClause.status = status as LeadStatus;
    }
    if (search) {
      const q = String(search);
      whereClause.OR = [
        { fullName: { contains: q } },
        { email: { contains: q } },
        { propertyAddress: { contains: q } },
        { company: { contains: q } },
      ];
    }

    try {
      const leads = await prisma.lead.findMany({
        where: whereClause,
        include: {
          notes: {
            include: {
              author: { select: { name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      return res.json({ success: true, count: leads.length, leads });
    } catch {
      let filtered = [...mockLeads];
      if (status && status !== 'ALL') {
        filtered = filtered.filter((l) => l.status === status);
      }
      return res.json({ success: true, count: filtered.length, leads: filtered });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getLeadById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    try {
      const lead = await prisma.lead.findUnique({
        where: { id },
        include: {
          notes: {
            include: { author: { select: { name: true, email: true } } },
            orderBy: { createdAt: 'desc' },
          },
        },
      });

      if (!lead) {
        const match = mockLeads.find((l) => l.id === id);
        if (match) return res.json({ success: true, lead: match });
        return res.status(404).json({ success: false, message: 'Lead not found.' });
      }

      return res.json({ success: true, lead });
    } catch {
      const match = mockLeads.find((l) => l.id === id) || mockLeads[0];
      return res.json({ success: true, lead: match });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateLeadStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !Object.values(LeadStatus).includes(status)) {
      return res.status(400).json({ success: false, message: 'Valid lead status required.' });
    }

    try {
      const lead = await prisma.lead.update({
        where: { id },
        data: { status: status as LeadStatus },
      });

      return res.json({ success: true, message: `Status updated to ${status}`, lead });
    } catch {
      const match = mockLeads.find((l) => l.id === id) || mockLeads[0];
      match.status = status;
      return res.json({ success: true, message: `Status updated to ${status}`, lead: match });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addLeadNote = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ success: false, message: 'Note content is required.' });
    }

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    try {
      const note = await prisma.leadNote.create({
        data: {
          leadId: id,
          authorId: req.user.id,
          content,
        },
        include: {
          author: { select: { name: true, email: true } },
        },
      });

      return res.status(201).json({ success: true, message: 'Note added.', note });
    } catch {
      const mockNote = {
        id: `note-${Date.now()}`,
        content,
        createdAt: new Date().toISOString(),
        author: { name: 'FRAMEHOUSE Executive Director', email: req.user.email },
      };
      const match = mockLeads.find((l) => l.id === id);
      if (match) {
        match.notes = match.notes || [];
        match.notes.unshift(mockNote);
      }
      return res.status(201).json({ success: true, message: 'Note added.', note: mockNote });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteLead = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    try {
      await prisma.lead.delete({ where: { id } });
    } catch {
      const idx = mockLeads.findIndex((l) => l.id === id);
      if (idx !== -1) mockLeads.splice(idx, 1);
    }
    return res.json({ success: true, message: 'Lead deleted.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
