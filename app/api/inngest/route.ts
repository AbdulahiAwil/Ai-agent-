import { serve } from 'inngest/next'

import {inngest} from "@/app/inngest/clients";
import { iphoneStoreAnlysisWorkflow } from '@/app/inngest/function';

export const {GET, POST, PUT} = serve({
    client: inngest,
    functions: [
        iphoneStoreAnlysisWorkflow
    ]
})


