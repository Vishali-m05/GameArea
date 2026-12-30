import express from "express";
import { getAIResponse } from "../ai/groq.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message, messages = [] } = req.body;

    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    if (!Array.isArray(messages)) {
      return res.status(400).json({
        error: "Invalid conversation history."
      });
    }

    const validMessages = messages
      .filter(
        (item) =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string" &&
          item.content.trim()
      )
      .slice(-20)
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, 3000)
      }));

    // Ensure the latest user message is included.
    const lastMessage =
      validMessages[validMessages.length - 1];

    if (
      !lastMessage ||
      lastMessage.role !== "user" ||
      lastMessage.content !== message.trim()
    ) {
      validMessages.push({
        role: "user",
        content: message.trim()
      });
    }

    console.log("Chat API called");
    console.log("User message:", message.trim());

    const reply = await getAIResponse(
      validMessages.slice(-20)
    );

    console.log("AI response generated successfully.");

    return res.json({
      reply
    });

  } catch (error) {
    console.error("Chat route error:", error);

    return res.status(500).json({
      error: "Unable to generate a response. Please try again."
    });
  }
});

export default router;