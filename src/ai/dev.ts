import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-technical-reports.ts';
import '@/ai/flows/faq-assistant.ts';
import '@/ai/flows/estimate-task-duration.ts';
import '@/ai/flows/translate-text.ts';
import '@/ai/flows/suggest-ticket-reply.ts';
import '@/ai/flows/suggest-optimal-route.ts';
import '@/ai/flows/analyze-customer-sentiment.ts';
