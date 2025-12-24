import { createTool } from "@inngest/agent-kit";
import { z } from "zod";


//    1. SEARCH TOOL (SERPER)
  
// export const iphoneStoreSearchTool = createTool({
//   name: "iphone_store_search",
//   description: "Search trusted online stores that sell Apple iPhones",

//   parameters: z.object({
//     query: z.string().describe("Search query e.g. buy iPhone 15 Pro online"),
//   }),

//   handler: async (input, { network, step }) => {
//     const response = await step?.run("serper_search", async () => {
//       const res = await fetch("https://google.serper.dev/shopping", {
//         method: "POST",
//         headers: {
//           "X-API-KEY": process.env.SERPER_API_KEY!,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ q: input.query, page: 1 }),
//       });

//       if (!res.ok) throw new Error(`Serper error: ${res.status}`);
//       return res.json();
//     });

//     // const stores = (response.organic || []).map((item: any) => ({
//     //   name: item.title,
//     //   url: item.link,
//     //   snippet: item.snippet,
//     //   price: item.price || null,
//     //   imageUrl: item.thumbnail,
//     //   source: "serper",
//     // }));

//     const priceRegex = /(\$|USD|EUR|€|£)\s?\d{2,5}([.,]\d{2})?/i;

//     const stores = (response.organic || []).map((item: any) => {
//       const match =
//         item.snippet?.match(priceRegex) || item.title?.match(priceRegex);

//       return {
//         name: item.title,
//         url: item.link,
//         snippet: item.snippet,
//         priceHint: match ? match[0] : "Not Found",
//         currency: match
//           ? match[0].includes("$")
//             ? "USD"
//             : match[0].includes("€")
//             ? "EUR"
//             : "Unknown"
//           : "Not Found",
//         source: "serper",
//       };
//     });
//     network.state.data.stores = stores;
    
//      await step?.run('save_to_db', async () => {
//         const { getDB } = await import('../db');
//         const db = await getDB();
//         const runId = network.state.data.runId;
        
//         console.log('🔍 [iPhones Scout] Attempting to save to DB...');
//         console.log('   runId:', runId);
//         console.log('   stores count:', stores.length);
          
//         if (runId) {
//           const result = await db.collection('results').updateOne(
//             { runId, status: 'running' },
//             {
//               $set: {
//                 'state.stores': stores,
//                 'progress.iphoneScout': 'completed',
//                 updatedAt: new Date(),
//               },
//             }
//           );
//           console.log('✅ [News Scout] DB Update Result:', {
//             matched: result.matchedCount,
//             modified: result.modifiedCount,
//           });
//         } else {
//           console.error('❌ [iPhone scoute] No runId in state!');
//         }
//       });


//     return { success: true, count: stores.length };
//   },
// });


// export const iphoneStoreScraperTool = createTool({
//   name: "iphone_store_scraper",
//   description: "Scrape iPhone product signals from store websites",

//   parameters: z.object({}),

//   handler: async (_, { network, step }) => {
//     const stores = (network.state.data.stores || []).slice(0, 5); // 🔒 limit

//     if (stores.length === 0) {
//       throw new Error("No stores found. Run search first.");
//     }

//     const fullResults: any[] = [];
//     const stateSummary: any[] = [];

//     for (const store of stores) {
//       const html = await step?.run(
//         `fetch_store`,
//         async () => {
//           try {
//             const res = await fetch(store.url, {
//               headers: {
//                 "User-Agent": "Mozilla/5.0 (InngestBot/1.0)",
//               },
//               signal: AbortSignal.timeout(8000), // ⏱ timeout
//             });

//             if (!res.ok) return null;
//             return res.text();
//           } catch {
//             return null;
//           }
//         }
//       );

//       if (!html) continue;

//       const text = html
//         .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
//         .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
//         .replace(/<[^>]+>/g, " ")
//         .replace(/\s+/g, " ")
//         .slice(0, 5000); // 🔒 truncate

//       const models = Array.from(
//         new Set(
//           text.match(/iPhone\s(1[3-6]|SE|Pro|Plus|Mini|Max)/gi) || []
//         )
//       );

//       const hasIphone = models.length > 0;

//       // 👉 FULL DATA → DATABASE
//       fullResults.push({
//         store: store.name,
//         url: store.url,
//         detectedModels: models.slice(0, 5),
//         confidence: hasIphone ? "medium" : "low",
//       });

//       // 👉 SMALL SUMMARY → STATE
//       stateSummary.push({
//         store: store.name,
//         hasIphone,
//       });
//     }

//     // ✅ STATE: Kaliya summary yar
//     network.state.data.scrapedStores = stateSummary;

//     // ✅ DB: Xogta buuxda
//     await step?.run("save_to_db", async () => {
//       const { getDB } = await import("../db");
//       const db = await getDB();
//       const runId = network.state.data.runId;

//       if (runId) {
//         await db.collection("results").updateOne(
//           { runId, status: "running" },
//           {
//             $set: {
//               "state.scrapedStores": fullResults,
//               "progress.iphoneScraper": "completed",
//               updatedAt: new Date(),
//             },
//           }
//         );
//       }
//     });

//     return {
//       success: true,
//       scraped: fullResults.length,
//     };
//   },
// });



export const iphoneStoreSearchTool = createTool({
  name: "iphone_store_search",
  description: "Search iPhone ecommerce listings with visible prices",

  parameters: z.object({
    query: z.string().describe("Product search query e.g. iPhone 16"),
    page: z.number().optional().default(1),
    num: z.number().optional().default(20),
  }),

  handler: async ({ query, page, num }, { network, step }) => {
    const response = await step?.run("serper_shopping_search", async () => {
      const res = await fetch("https://google.serper.dev/shopping", {
        method: "POST",
        headers: {
          "X-API-KEY": process.env.SERPER_API_KEY!,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: query,
          page,
          num,
        }),
      });

      if (!res.ok) {
        throw new Error(`Serper error: ${res.status}`);
      }

      return res.json();
    });

    // Shopping store item type
        type ShoppingStore = {
          name: string;
          url: string;
          snippet: string;
          priceHint: string;
          currency: string;
          imageUrl?: string;
          source?: string;
          rating?: number;
          ratingCount?: number;
          productId?: string;
          position?: number;
        };
    
        // ✅ SHOPPING results
        const stores: ShoppingStore[] = (response.shopping || []).map((item: any) => ({
          name: item.title,
          url: item.link,
          snippet: `${item.source} • Rating ${item.rating ?? "N/A"}`,
          priceHint: item.price ?? "Not Found",
          currency: item.price?.includes("$")
            ? "USD"
            : item.price?.includes("€")
            ? "EUR"
            : item.price?.includes("£")
            ? "GBP"
            : "Unknown",
          imageUrl: item.imageUrl,
          source: item.source,
          rating: item.rating,
          ratingCount: item.ratingCount,
          productId: item.productId,
          position: item.position,
        }));

    // Save to state
    network.state.data.stores = stores;

    // Optional DB save
    await step?.run("save_to_db", async () => {
      const { getDB } = await import("../db");
      const db = await getDB();
      const runId = network.state.data.runId;

      if (!runId) return;

      await db.collection("results").updateOne(
        { runId },
        {
          $set: {
            "state.stores": stores,
            "progress.iphoneScout": "completed",
            updatedAt: new Date(),
          },
        }
      );
    });

    return {
      success: true,
      count: stores.length,
      withPrices: stores.filter(s => s.priceHint !== "Not Found").length,
    };
  },
});
