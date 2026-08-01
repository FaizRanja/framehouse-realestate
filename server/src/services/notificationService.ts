import { prisma } from '../config/db';

export interface LeadNotificationData {
  leadId: string;
  fullName: string;
  email: string;
  propertyAddress: string;
  desiredVideoType: string;
}

export class NotificationService {
  /**
   * Triggers lead notification & saves system notification record
   */
  static async sendNewLeadAlert(data: LeadNotificationData): Promise<void> {
    try {
      // 1. Create in-app system notification record
      await prisma.notification.create({
        data: {
          type: 'LEAD_NEW',
          title: `New Property Video Request from ${data.fullName}`,
          message: `Lead #${data.leadId} for ${data.propertyAddress} (${data.desiredVideoType}). Contact: ${data.email}`,
        },
      });

      // 2. Email Provider Abstraction Log
      console.log(`
=========================================================
📩 [NOTIFICATION SERVICE - NEW LEAD ALERT]
To: admin@framehousevisuals.com
Subject: 🎬 New Video Lead: ${data.propertyAddress}
Lead ID: ${data.leadId}
Client: ${data.fullName} (${data.email})
Package: ${data.desiredVideoType}
=========================================================
      `);
    } catch (error) {
      console.error('Failed to dispatch notification:', error);
    }
  }
}
