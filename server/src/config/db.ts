import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient({
  log: [], // Quiet console logging when local MySQL database is uninitialized
});
