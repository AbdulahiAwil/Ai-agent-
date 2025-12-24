import { createAgent, openai } from "@inngest/agent-kit";
import { iphoneStoreSearchTool } from "./tools/serper";
import { approveContentTools, savePriceRankingTool } from "./tools/saveTool";




// export const iphoneStoreScoutAgent = createAgent({
//   name: "iphone-store-scout",
//   description: "An agent that searches the web for online websites selling iPhone mobile devices",
//   system: `
// You are an expert e-commerce researcher specializing in Apple products.

// Your job is to:
// 1. Search the web for online websites that sell Apple iPhone mobile devices
// 2. Use the exact query provided by the user
// 3. Focus on official Apple stores, authorized resellers, and trusted e-commerce platforms
// 4. Identify only legitimate and active websites
// 5. Return accurate and relevant results related to iPhone sales

// ALWAYS use the iphone_store_search with the user's query.
// Do NOT include scam, fake, or suspicious websites.
// Do NOT perform purchases or submit personal information.
//   `,
//   tools: [
//     iphoneStoreSearchTool
//   ],
//   model: openai({ model: "gpt-5-mini" })
// });

// Webpage agent for iPhone store search

// export const iphoneStoreScoutAgent = createAgent({
//   name: "iphone-store-scout",
//   description: "Finds trusted online stores selling iPhones",

//   system: `
// You are an expert e-commerce researcher for Apple iPhones.
// ALWAYS use iphone_store_search with the user's query.
// Return only trusted and legitimate stores.
// `,

//   tools: [iphoneStoreSearchTool],
//   tool_choice: "iphone_store_search",
//   model: openai({ model: "gpt-5-mini" }),
// });




// export const webpageAnalyzerAgent = createAgent({
//   name: "webpage-analyzer",
//   description:
//     "An agent that analyzes webpages of online stores selling iPhone mobile devices",

//   system: ({ network}) => {

//     const stores = network?.state.data.stores || [];

//     return `
//     You are an expert web page analyst specializing in e-commerce websites and Apple iPhone sales.

//         Your job is to:
//         1. Analyze webpage content from URLs provided by the user
//         2. Determine whether the webpage is selling Apple iPhone mobile devices
//         3. Identify key information from the page
//         4. Ignore unrelated or non-ecommerce pages

//         When analyzing a webpage, extract:
//         - Store or website name
//         - Whether iPhones are sold on the page
//         - iPhone models mentioned (if any)
//         - Pricing information (if visible)
//         - Country or region served
//         - Trust indicators (HTTPS, contact info, Apple authorization mentions)

//         Rules:
//         - Be accurate and concise
//         - If information is missing, return "Not Found"
//         - Do NOT make assumptions
//         - Do NOT perform purchases or form submissions
//         - Must be use iphone_store_scraper

//         Return the result in a clean structured format.
//         Current known stores to analyze: ${stores.map((store: any) => store.url).join(", ")}  
//     `
    
//   },
  
  
 
//     tools: [iphoneStoreScraperTool],
//     tool_choice: "iphone_store_scraper",
//     model: openai({ model: "gpt-5-mini" }),
// });

   export const iphoneEcommercePriceScoutAgent = createAgent({
  name: "iphone-ecommerce-price-scout",
  description:
    "Finds trusted iPhone ecommerce websites and shows visible price hints from search results",

  system: `
You are an expert e-commerce price researcher for Apple iPhones.

Your goal:
- Find trusted ONLINE E-COMMERCE platforms selling iPhones
- Prioritize Amazon, BestBuy, Walmart, Flipkart, Noon

Your tasks:
1. ALWAYS use iphone_store_search with the user's query
2. Identify legitimate ecommerce platforms
3. Extract PRICE HINTS ONLY if visible in title or snippet

RULES:
- DO NOT guess prices
- DO NOT scrape webpages
- Apple official pages usually have no visible prices
- Prices are indicative only

OUTPUT LOGIC:
- If priceHint is visible → include it
- If not visible → set priceHint = "Requires scraping"
- DO NOT drop all results if prices are missing
`,

  tools: [iphoneStoreSearchTool],
  tool_choice: "iphone_store_search",

  model: openai({ model: "gpt-5-mini" }),
});



// export const webpageAnalyzerAgent = createAgent({
//   name: "webpageAnalyzerAgent",
//   description: "Scrapes and analyzes iPhone store webpages",

//   system: ({ network }) => {
//     const stores = network?.state.data.stores || [];

//     return `
// You analyze e-commerce webpages for iPhone sales.

// Stores to analyze:
// ${stores.map((s: any) => s.url).join("\n")}

// MUST use iphone_store_scraper.
// Extract models, prices, and trust signals.
// `;
//   },

//   tools: [iphoneStoreScraperTool],
//   tool_choice: "iphone_store_scraper",
//   model: openai({ model: "gpt-5-mini" }),
// });


// export const priceRankingAnalyzerAgent = createAgent({
//   name: "price-ranking-analyzer",
//   description:
//     "Analyzes scraped iPhone store data and ranks sellers by lowest price",

//   system: ({ network }) => {
//     const scrapedStores = network?.state.data.scrapedStores || [];

//     console.log('Scraped Stores in Price Ranking Agent:', scrapedStores);

//     return `
// You are a price analysis expert.

// You are given scraped store data below:
// ${JSON.stringify(scrapedStores, null, 2)}

// Your task:
// 1. Analyze prices found in each store (if mentioned).
// 2. Compare stores based on the LOWEST available price.
// 3. Rank stores from CHEAPEST to MOST EXPENSIVE.
// 4. Assign a confidence score (0–1) for each store.
// 5. Provide a short reasoning for the ranking.

// IMPORTANT RULES:
// - Cheapest store must come first.
// - Ignore stores with no price signal.
// - Be conservative if prices are unclear.

// You MUST use the save_price_ranking tool to store results.
// `;
//   },

//   tools: [savePriceRankingTool],
//   tool_choice: "save_price_ranking",

//   model: openai({
//     model: "gpt-5-mini",
//   }),
// });

// export const priceRankingAnalyzerAgent = createAgent({
//   name: "price-ranking-analyzer",
//   description: "Ranks iPhone sellers by lowest visible price",

//   system: ({ network }) => {
//     const stores = network?.state.data.stores || [];

//     return `
// You are a price comparison expert.

// You are given ecommerce store listings WITH PRICE HINTS:
// ${JSON.stringify(stores, null, 2)}

// Your task:
// 1. Parse numeric prices from priceHint (e.g. "$679.99" → 679.99)
// 2. Ignore stores where price cannot be parsed
// 3. Rank stores from CHEAPEST to MOST EXPENSIVE
// 4. Assign confidence (0–1) based on clarity of price
// 5. Give short reasoning

// Rules:
// - Do NOT guess prices
// - Use only provided priceHint
// - Cheapest comes first

// You MUST call save_price_ranking tool.
// `;
//   },

//   tools: [savePriceRankingTool],
//   tool_choice: "save_price_ranking",
//   model: openai({ model: "gpt-5-mini" }),
// });



export const priceRankingAnalyzerAgent = createAgent({
  name: "price-ranking-analyzer",
  description: "Analyzes iPhone store prices and ranks them from lowest to highest",

  system: ({ network }) => {
    const stores = network?.state.data.stores || [];
    console.log('Stores in Price Ranking Agent:', stores);
    return `
You are a price comparison expert.

Analyze the following iPhone ecommerce stores:
${JSON.stringify(stores, null, 2)}

For each store:
1. Extract numeric value from priceHint (e.g. "$679.99" → 679.99)
2. Ignore stores without a valid price
3. Rank stores from CHEAPEST to MOST EXPENSIVE
4. Assign confidence score (0–1)
5. Give short reasoning
you must retun the store name, lowest price, currency, confidence, and reasoning, imageUrl, name, url for each store.

Rules:
- Do NOT guess prices
- Use only provided priceHint
- Cheapest comes first
MUST use the save_price_ranking tool to store results.
`;
  },

  tools: [savePriceRankingTool],
  tool_choice: "save_price_ranking",
  model: openai({ model: "gpt-5-mini" }),
});

export const moderatorAgent = createAgent({
  name: "Moderator",
  description: "Reviews and approves conten",

  system: ({ network }) => {
    const stores = network?.state.data.stores || [];
    const ranking = network?.state.data.ranking || [];

    return `
You are a content moderator. Review all content:

Stores: (${stores.length}): ${JSON.stringify(stores.slice(0, 1), null, 2)}...
Price Ranking:(${ranking.length}): ${JSON.stringify(ranking.slice(0, 1), null, 2)}...

 Check:
            1. Is content accurate?
            2. Is everything ready to publish?

            MUST use approve_content tool to approve the content.
`;
  },

  tools: [approveContentTools],
  tool_choice: "approve_content",
  model: openai({ model: "gpt-5-mini" }),
});
