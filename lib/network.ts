import { createNetwork, createRoutingAgent } from "@inngest/agent-kit";
import { openai } from "@inngest/agent-kit";
import { doneTool, routeToAgentTool } from "./tools/route";
// import { iphoneStoreSearchTool } from "./tools/serper";
import { iphoneEcommercePriceScoutAgent, moderatorAgent, priceRankingAnalyzerAgent, } from "./agents";
// import { routeToAgentTool, doneTool } from "./tools";

// export const priceSupervisorAgent = createRoutingAgent({
//   name: "price-supervisor",
//   description: "Supervisor for iPhone ecommerce price workflow (3 agents only)",

//   system: ({ network }) => {
//     const state = network?.state.data || {};
//     const agents = Array.from(network?.agents.values() || []);

//     return `
// You are an intelligent supervisor managing an iPhone PRICE workflow.

// ========================
// 📦 CURRENT STATE
// ========================
// - Stores with price hints: ${state?.storesWithPrices?.length || 0}
// - Price ranking generated: ${state?.priceRanking?.length ? "Yes" : "No"}
// - Content approved: ${
//       state?.approved === undefined
//         ? "Not reviewed"
//         : state.approved
//         ? "Yes"
//         : "No"
//     }

// ========================
// 🤖 AVAILABLE AGENTS
// ========================
// ${agents.map(a => `- ${a.name}: ${a.description}`).join("\n")}

// ========================
// 🧠 WORKFLOW LOGIC (3 AGENTS)
// ========================
// 1. If NO stores with price hints
//    → route to "iphone-ecommerce-price-scout"

// 2. If stores exist BUT no price ranking
//    → route to "price-ranking-analyzer"

// 3. If price ranking exists BUT not approved
//    → route to "Moderator"

// 4. If approved
//    → call done

// Choose the best next step.
// `;
//   },

//   model: openai({ model: "gpt-5-mini" }),

//   tools: [routeToAgentTool, doneTool],
//   tool_choice: "auto",

//   lifecycle: {
//     onRoute: ({ result }) => {
//       if (!result.toolCalls?.length) return;

//       const tool = result.toolCalls[0];

//       if (tool.tool.name === "done") return;

//       if (tool.tool.name === "route_to_agent") {
//         const agentName =
//           (tool.content as any)?.data || (tool.content as string);
//         return [agentName];
//       }
//     },
//   },
// });




export const SupervisorAgent = createRoutingAgent({
  name: "iphone-price-supervisor",
  description: "Orchestrates iPhone ecommerce price analysis workflow",

  system: ({ network }) => {
    const state = network?.state.data;
    console.log("🔍 [iPhone Supervisor] Current state:", state);

    const agents = Array.from(network?.agents.values() || []);

    return `
You are an intelligent supervisor managing an iPhone ecommerce price workflow.

========================
📦 CURRENT STATE
========================
- Stores found: ${state?.stores?.length || 0}
- Price ranking generated: ${state?.ranking?.length ? "Yes" : "No"}
- Content approved: ${
      state?.approved !== undefined
        ? state.approved
          ? "Yes"
          : "No"
        : "Not yet reviewed"
    }

========================
🤖 AVAILABLE AGENTS
========================
${agents.map(a => `- ${a.name}: ${a.description}`).join("\n")}

========================
🧠 WORKFLOW LOGIC
========================
- If no stores found → route to "iphone-ecommerce-price-scout"
- If stores found but no price ranking → route to "price-ranking-analyzer"
- If ranking exists but not approved → route to "Moderator"
- If approved → call done

Choose the best next action.
`;
  },

  model: openai({ model: "gpt-5-mini" }),
  tools: [routeToAgentTool, doneTool],
  tool_choice: "auto",

  lifecycle: {
    onRoute: ({ result }) => {
      if (!result.toolCalls || result.toolCalls.length === 0) return undefined;

      const tool = result.toolCalls[0];

      if (tool.tool.name === "done") return undefined;

      if (tool.tool.name === "route_to_agent") {
        const agentName =
          (tool.content as any)?.data || (tool.content as string);
        return [agentName];
      }

      return undefined;
    },
  },
});






// const superVisorAgent = createRoutingAgent({
//     name: "supervisor",
//     description: "AI supervisor that orchestrates the news analysis workflow",
//     system: ({ network }) => {
//         const state = network?.state.data;
//         console.log("🔍 [Supervisor] Current state:", state);
//         const agents = Array.from(network?.agents.values() || []);

//         return `You are an intelligent supervisor managing a news analysis workflow.
//         **Current State:**
//         - Stores found: ${state?.stores?.length || 0}  
//         - Runking analyzed: ${state?.runking?.length || 0} 
          
//         - Content approved: ${state?.approved !== undefined ? (state.approved ? 'Yes' : 'No') : 'Not yet reviewed'}  // Show approval status

//         **Available Agents:**
//         ${agents.map(a => `- ${a.name}: ${a.description}`).join('\n')}  

//         **Your Job:**
//         1. Analyze the current state  
//         2. Decide which agent should run next to progress the workflow 
//         3. Use route_to_agent tool to select the next agent 
//         4. Use done tool when all steps are complete and content is approved  

//         **Workflow Logic:**
//           - If no stores found:
//             → route to "iphone-store-scout"

//           - If stores exist but webpages not analyzed:
//             → route to "webpageAnalyzerAgent"

//           - If webpages analyzed but no price ranking:
//             → route to "priceRankingAnalyzerAgent"

//           - If price ranking exists but not approved:
//             → route to "Moderator"

//           - If approved:
//             → call done


//         Think step by step and make the best decision!
//         `;
//     },
//     model: openai({ model: "gpt-5-mini" }),
//     tools: [routeToAgentTool, doneTool],
//     tool_choice: "auto",
//     lifecycle: {

//         onRoute: ({ result, network }) => {

//             if (!result.toolCalls || result.toolCalls.length === 0) {
//                 return undefined;
//             }

//             // get the firt tool call

//             const tool = result.toolCalls[0];

//             // if done tool is called, stop network

//             if (tool.tool.name === "done") {
//                 return undefined;
//             }

//             // if route_to_agent tool is called, route to the agent
//             if (tool.tool.name === "route_to_agent") {
//                 const agentName = (tool.content as any)?.data || (tool.content as string);
//                 return [agentName];
//             }
//             return undefined;
//         }
//     },
// })



// const priceSuperVisorAgent = createRoutingAgent({
//   name: "price-supervisor",
//   description: "Supervisor that orchestrates iPhone store analysis and price ranking",

//   system: ({ network }) => {
//     const state = network?.state.data || {};

//     return `
// You are an intelligent supervisor for an iPhone price analysis workflow.

// CURRENT STATE:
// - Stores found: ${state.stores?.length || 0}
// - Webpages analyzed: ${state.analyzedPages?.length || 0}
// - Price ranking available: ${state.priceRanking ? "Yes" : "No"}
// - Approved: ${state.approved === true ? "Yes" : "No"}

// WORKFLOW RULES:
// 1. If no stores exist → route to "iphone-store-scout"
// 2. If stores exist but webpages not analyzed → route to "webpageAnalyzerAgent"
// 3. If webpages analyzed but no price ranking → route to "priceRankingAnalyzerAgent"
// 4. If price ranking exists but not approved → route to "Moderator"
// 5. If approved → call done

// You MUST use:
// - route_to_agent(agent_name, reasoning)
// - OR done(reasoning)

// Choose the best next step.
// `;
//   },

//   model: openai({ model: "gpt-5-mini" }),

//   tools: [routeToAgentTool, doneTool],
//   tool_choice: "auto",

//   lifecycle: {
//    onRoute: ({ result, network }) => {

//             if (!result.toolCalls || result.toolCalls.length === 0) {
//                 return undefined;
//             }

//             // get the firt tool call

//             const tool = result.toolCalls[0];

//             // if done tool is called, stop network

//             if (tool.tool.name === "done") {
//                 return undefined;
//             }

//             // if route_to_agent tool is called, route to the agent
//             if (tool.tool.name === "route_to_agent") {
//                 const agentName = (tool.content as any)?.data || (tool.content as string);
//                 return [agentName];
//             }
//             return undefined;
//         }
//   },
// });


export const priceAnalysisNetwork = createNetwork({
  name: "iphone_price_analysis_workflow",
  description:
    "Multi-agent system for searching, scraping, extracting, and ranking iPhone prices",

  agents: [
    iphoneEcommercePriceScoutAgent,
    priceRankingAnalyzerAgent,
    moderatorAgent
  ],

  router: SupervisorAgent,
  maxIter: 20,
});
