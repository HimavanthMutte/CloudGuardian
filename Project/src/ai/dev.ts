import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-blocking-rules.ts';
import '@/ai/flows/summarize-attack-log.ts';