import { createTool } from "@inngest/agent-kit";
import { z } from "zod";



// export const savePriceRankingTool = createTool({
//   name: "save_price_ranking",
//   description: "Save ranked iPhone store prices",

//   parameters: z.object({
//     ranking: z.array(
//       z.object({
//         store: z.string(),
//         lowestPrice: z.number(),
//         currency: z.string(),
//         confidence: z.number(),
//         reasoning: z.string(),
//       })
//     ),
//   }),

//   handler: async (input, { network, step }) => {
//     network.state.data.priceRanking = input.ranking;

//     await step?.run("save_to_db", async () => {
//       const { getDB } = await import("../db");
//       const db = await getDB();
//       const runId = network.state.data.runId;

//       if (!runId) {
//         console.error("❌ No runId found");
//         return;
//       }

//       await db.collection("results").updateOne(
//         { runId, status: "running" },
//         {
//           $set: {
//             "state.priceRanking": input.ranking,
//             "progress.priceRankingAnalyzer": "completed",
//             updatedAt: new Date(),
//           },
//         }
//       );
//     });

//     return {
//       success: true,
//       storesRanked: input.ranking.length,
//     };
//   },
// });



// export const saveStoresTool = createTool({
//   name: "save_stores",
//   description: "Save discovered iPhone stores",

//   parameters: z.object({
//     stores: z.array(
//       z.object({
//         name: z.string(),
//         url: z.string().url(),
//         snippet: z.string().optional(),
//         source: z.string().optional(),
//       })
//     ),
//   }),

//   handler: async (input, { network, step }) => {
//     network.state.data.stores = input.stores;

//     await step?.run("save_to_db", async () => {
//       const { getDB } = await import("../db");
//       const db = await getDB();
//       const runId = network.state.data.runId;

//       if (runId) {
//         await db.collection("results").updateOne(
//           { runId, status: "running" },
//           {
//             $set: {
//               "state.stores": input.stores,
//               "progress.iphoneStoreScout": "completed",
//               updatedAt: new Date(),
//             },
//           }
//         );
//       } else {
//         console.error("❌ No runId found");
//       }
//     });

//     return {
//       success: true,
//       storesFound: input.stores.length,
//     };
//   },
// });



// export const saveScrapedStoresTool = createTool({
//   name: "save_scraped_stores",
//   description: "Save analyzed webpage data for iPhone stores",

//   parameters: z.object({
//     scrapedStores: z.array(
//       z.object({
//         store: z.string(),
//         url: z.string().url(),
//         sellsIphone: z.boolean(),
//         models: z.array(z.string()).optional(),
//         prices: z.array(z.number()).optional(),
//         currency: z.string().optional(),
//         region: z.string().optional(),
//         trustSignals: z.array(z.string()).optional(),
//       })
//     ),
//   }),

//   handler: async (input, { network, step }) => {
//     network.state.data.scrapedStores = input.scrapedStores;

//     await step?.run("save_to_db", async () => {
//       const { getDB } = await import("../db");
//       const db = await getDB();
//       const runId = network.state.data.runId;

//       if (runId) {
//         await db.collection("results").updateOne(
//           { runId, status: "running" },
//           {
//             $set: {
//               "state.scrapedStores": input.scrapedStores,
//               "progress.webpageAnalyzer": "completed",
//               updatedAt: new Date(),
//             },
//           }
//         );
//       } else {
//         console.error("❌ No runId found");
//       }
//     });

//     return {
//       success: true,
//       pagesAnalyzed: input.scrapedStores.length,
//     };
//   },
// });

export const savePriceRankingTool = createTool({
  name: "save_price_ranking",
  description: "Save ranked iPhone store prices to the database",

  parameters: z.object({
    ranking: z.array(
      z.object({
        store: z.string(),
        lowestPrice: z.number(),
        currency: z.string(),
        confidence: z.number(),
        reasoning: z.string(),
        imageUrl: z.string(),
        name: z.string(),
        url: z.string(),
      })
    ),
  }),

  handler: async (input, { network, step }) => {
    // Save to network state
    network.state.data.ranking = input.ranking;

    // Save to database
    await step?.run("save_to_db", async () => {
      const { getDB } = await import("../db");
      const db = await getDB();

      const runId = network.state.data.runId;

      if (runId) {
        await db.collection("results").updateOne(
          { runId, status: "running" },
          {
            $set: {
              "state.ranking": input.ranking,
              "progress.priceRankingAnalyzer": "completed",
              updatedAt: new Date(),
            },
          }
        );
          return {
        success: true,
        count: input.ranking.length,
    };
      } else {
        console.error("❌ No runId found");
      }


    });

    return {
      success: true,
      count: input.ranking.length,
    };
  },
});




export const approveContentTools = createTool({
    name: "approve_content",
    description: "Approve or reject content",
    parameters: z.object({
        approved: z.boolean(),
        notes: z.string().default(''),
    }),

    handler: async (input, {network, step}) =>{

        // store the approved content in the network state
        network.state.data.approved = input.approved;

        if (input.notes) {
            network.state.data.notes = input.notes;
        }

        await step?.run('save_to_db', async () => {
            const { getDB } = await import('../db');

            const db = await getDB();

            const runId = network.state.data.runId;

            if (runId) {

                const result = await db.collection('results').updateOne(
                    { runId, status: 'running' },
                    {
                        $set: {
                            'state.approved': input.approved,
                            'state.moderatorNotes': input.notes,
                            'progress.moderator': 'completed',
                            status: "success",
                            updatedAt: new Date(),
                            completedAt: new Date()
                        }
                    }
                )

            } else {
                console.error('❌ [Moderator] No runId in state!');
            }

            return { success: true, approved: input.approved };
        })

    }
})
