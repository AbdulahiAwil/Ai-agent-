import { createTool } from "@inngest/agent-kit";
import { z } from "zod";

export const routeToAgentTool = createTool({
  name: "route_to_agent",
  description: "Route workflow to the next price analysis agent",

  parameters: z.object({
    agent_name: z
      .string()
      .describe("Exact name of the next agent to execute"),
    reasoning: z
      .string()
      .describe("Why this agent should run next in the price workflow"),
  }),

  handler: async ({ agent_name, reasoning }, { network }) => {
    console.log("💰 [Price Supervisor] Routing to agent:", agent_name);
    console.log("🧠 Reason:", reasoning);

    if (!network) {
      throw new Error("Network not available");
    }

    const agent = network.agents.get(agent_name);

    if (!agent) {
      throw new Error(`Agent "${agent_name}" not found in network`);
    }

    // Optional: store routing history
    network.state.data.lastRoutedAgent = agent_name;
    network.state.data.lastRoutingReason = reasoning;

    return agent.name;
  },
});

export const doneTool = createTool({
  name: "done",
  description: "Mark the price comparison workflow as completed",

  parameters: z.object({
    reasoning: z
      .string()
      .describe("Why the price workflow is considered complete"),
  }),

  handler: async ({ reasoning }, { network }) => {
    console.log("✅ [Price Supervisor] Workflow completed");
    console.log("🧠 Final Reasoning:", reasoning);

    if (network) {
      network.state.data.workflowStatus = "completed";
      network.state.data.completedAt = new Date().toISOString();
      network.state.data.completionReason = reasoning;
    }

    return undefined;
  },
});