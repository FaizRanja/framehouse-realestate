import { Request, Response } from 'express';
import { prisma } from '../config/db';

const mockTestimonials: any[] = [
  {
    id: 'test-1',
    clientName: 'Alexander Wright',
    clientRole: 'Luxury Listing Specialist',
    brokerage: 'Compass Beverly Hills',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    content: 'FRAMEHOUSE transformed our photo packages into scroll-stopping Instagram reels that generated over 140k views and 3 direct luxury buyer inquiries in our first week.',
    order: 1,
    published: true,
  },
  {
    id: 'test-2',
    clientName: 'Elena Rostova',
    clientRole: 'Managing Broker',
    brokerage: "Sotheby's International Realty",
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    content: 'The 24-hour turnaround on our Bel Air penthouse video presentation was flawless. The MLS compliant files saved us hours of re-formatting.',
    order: 2,
    published: true,
  },
  {
    id: 'test-3',
    clientName: 'David Sterling',
    clientRole: 'Principal Agent',
    brokerage: 'The Agency RE',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    content: 'Our team uses the Monthly Retainer Suite for every single property listing. It has completely elevated our personal brand equity.',
    order: 3,
    published: true,
  },
];

export const getTestimonials = async (_req: Request, res: Response) => {
  try {
    try {
      const testimonials = await prisma.testimonial.findMany({
        where: { published: true },
        orderBy: { order: 'asc' },
      });
      return res.json({ success: true, count: testimonials.length, testimonials });
    } catch {
      return res.json({ success: true, count: mockTestimonials.length, testimonials: mockTestimonials });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createTestimonial = async (req: Request, res: Response) => {
  try {
    const { clientName, clientRole, brokerage, avatarUrl, rating, content, order } = req.body;

    try {
      const testimonial = await prisma.testimonial.create({
        data: {
          clientName,
          clientRole,
          brokerage,
          avatarUrl: avatarUrl || null,
          rating: rating ? parseInt(rating, 10) : 5,
          content,
          order: order ? parseInt(order, 10) : 0,
        },
      });

      return res.status(201).json({ success: true, testimonial });
    } catch {
      const newTestimonial = {
        id: `test-${Date.now()}`,
        clientName,
        clientRole,
        brokerage,
        avatarUrl: avatarUrl || null,
        rating: rating ? parseInt(rating, 10) : 5,
        content,
        order: 0,
        published: true,
      };
      mockTestimonials.push(newTestimonial);
      return res.status(201).json({ success: true, testimonial: newTestimonial });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTestimonial = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      const testimonial = await prisma.testimonial.update({
        where: { id },
        data: req.body,
      });
      return res.json({ success: true, testimonial });
    } catch {
      const match = mockTestimonials.find((t) => t.id === id) || mockTestimonials[0];
      Object.assign(match, req.body);
      return res.json({ success: true, testimonial: match });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTestimonial = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      await prisma.testimonial.delete({ where: { id } });
    } catch {
      const idx = mockTestimonials.findIndex((t) => t.id === id);
      if (idx !== -1) mockTestimonials.splice(idx, 1);
    }
    return res.json({ success: true, message: 'Testimonial deleted.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
