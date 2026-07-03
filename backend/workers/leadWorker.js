import { Queue, Worker } from 'bullmq';
import Redis from 'ioredis';

const redisConnection = new Redis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null
});

export const leadQueue = new Queue('LeadProcessing', { connection: redisConnection });

const worker = new Worker('LeadProcessing', async (job) => {
  const { leadData, type } = job.data;

  if (type === 'NEW_ENQUIRY') {
    console.log(`[Worker] Sending Welcome Email to ${leadData.email}`);
    console.log(`[Worker] Triggering WhatsApp API for ${leadData.mobileNumber}`);
    console.log(`[Worker] Creating Follow-up Task in CRM`);
  }
}, { connection: redisConnection });

worker.on('completed', job => console.log(`Job ${job.id} completed!`));
worker.on('failed', (job, err) => console.error(`Job ${job.id} failed:`, err));