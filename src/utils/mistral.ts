/**
 * Mistral AI Client for generating content using Mistral's API.
 * Powers flashcard generation, social story generation, and therapist insights.
 */

const API_KEY = import.meta.env.VITE_MISTRAL_API_KEY || '';
const API_URL = "https://api.mistral.ai/v1/chat/completions";
const MODEL = "mistral-large-latest";

export interface MistralResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

/**
 * Call Mistral API with a message
 */
export async function callMistral(prompt: string, systemPrompt?: string): Promise<string> {
    if (!API_KEY) {
        throw new Error("VITE_MISTRAL_API_KEY not configured");
    }

    const messages: Array<{ role: "system" | "user"; content: string }> = [];
    
    if (systemPrompt) {
        messages.push({ role: "system", content: systemPrompt });
    }
    
    messages.push({ role: "user", content: prompt });

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
            model: MODEL,
            messages: messages,
            temperature: 0.7,
            max_tokens: 1024,
        }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `Mistral API error: ${response.status}`);
    }

    const data = (await response.json()) as MistralResponse;
    return data.choices[0]?.message?.content || "";
}

/**
 * Generate flashcards using Mistral
 */
export async function generateFlashcardsWithMistral(prompt: string, numFlashcards: number = 5): Promise<Array<{ title: string; description: string; icon: string }>> {
    const systemPrompt = `You are an educational content creator specializing in creating step-by-step learning flashcards for children with special needs. Generate ${numFlashcards} flashcards based on the user's request. Each flashcard should have a clear title, a simple encouraging description, and a relevant emoji icon that represents the action. Format your response ONLY as a valid JSON array with objects containing "title", "description", and "icon" fields. No other text. Keep language simple, positive, and actionable. Choose colorful, engaging emojis that children will love.`;

    const response = await callMistral(prompt, systemPrompt);
    
    try {
        // Try to parse as JSON array
        const flashcards = JSON.parse(response);
        if (Array.isArray(flashcards)) {
            return flashcards
                .filter((f: unknown) => f && typeof f === "object" && "title" in f)
                .slice(0, numFlashcards)
                .map((f: { title?: string; description?: string; icon?: string }) => ({
                    title: String(f?.title ?? "Step").trim() || "Step",
                    description: String(f?.description ?? "").trim() || "Do this step.",
                    icon: String(f?.icon ?? "✨").trim().slice(0, 2) || "✨",
                }));
        }
    } catch {
        // If JSON parsing fails, try to extract JSON from response
        const jsonMatch = response.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            try {
                const flashcards = JSON.parse(jsonMatch[0]);
                if (Array.isArray(flashcards)) {
                    return flashcards
                        .filter((f: unknown) => f && typeof f === "object" && "title" in f)
                        .slice(0, numFlashcards)
                        .map((f: { title?: string; description?: string; icon?: string }) => ({
                            title: String(f?.title ?? "Step").trim() || "Step",
                            description: String(f?.description ?? "").trim() || "Do this step.",
                            icon: String(f?.icon ?? "✨").trim().slice(0, 2) || "✨",
                        }));
                }
            } catch {
                // Fall through to error
            }
        }
    }

    throw new Error("Failed to parse flashcard response from Mistral");
}

/**
 * Generate a social story using Mistral
 */
export async function generateSocialStoryWithMistral(topic: string, childAge: number): Promise<Array<{ step: number; title: string; text: string; emotionSupport: string; emoji: string }>> {
    const systemPrompt = `You are an expert in creating social stories for children with autism spectrum disorder. Create a 5-step social story that helps a ${childAge}-year-old child understand and prepare for "${topic}". Each step should have:
- A clear, encouraging title
- Simple, age-appropriate text (2-3 sentences max)
- An emoji-based emotion support statement
- A relevant emoji

Format your response ONLY as a valid JSON array of 5 objects with fields: "step" (number 1-5), "title", "text", "emotionSupport", and "emoji". No other text. Keep language simple, positive, and reassuring.`;

    const prompt = `Create a social story to help a child prepare for and understand "${topic}"`;
    const response = await callMistral(prompt, systemPrompt);
    
    try {
        const story = JSON.parse(response);
        if (Array.isArray(story) && story.length === 5) {
            return story.map((s: { step?: number; title?: string; text?: string; emotionSupport?: string; emoji?: string }, idx: number) => ({
                step: s?.step ?? idx + 1,
                title: String(s?.title ?? "Step").trim(),
                text: String(s?.text ?? "").trim(),
                emotionSupport: String(s?.emotionSupport ?? "").trim(),
                emoji: String(s?.emoji ?? "✨").slice(0, 2),
            }));
        }
    } catch {
        const jsonMatch = response.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            try {
                const story = JSON.parse(jsonMatch[0]);
                if (Array.isArray(story) && story.length === 5) {
                    return story.map((s: { step?: number; title?: string; text?: string; emotionSupport?: string; emoji?: string }, idx: number) => ({
                        step: s?.step ?? idx + 1,
                        title: String(s?.title ?? "Step").trim(),
                        text: String(s?.text ?? "").trim(),
                        emotionSupport: String(s?.emotionSupport ?? "").trim(),
                        emoji: String(s?.emoji ?? "✨").slice(0, 2),
                    }));
                }
            } catch {
                // Fall through
            }
        }
    }

    throw new Error("Failed to parse social story response from Mistral");
}

/**
 * Generate therapeutic insights using Mistral
 */
export async function generateTherapeuticInsights(behaviourData: string): Promise<Array<{ title: string; description: string; type: "recommendation" | "success" | "warning" }>> {
    const systemPrompt = `You are an expert behavioral analyst specializing in autism spectrum disorder. Analyze the provided behavior data and generate 3 actionable insights. For each insight, provide a title, description, and type (recommendation, success, or warning). Format your response ONLY as a valid JSON array of 3 objects with fields: "title", "description", and "type". No other text. Keep language professional but accessible to caregivers.`;

    const response = await callMistral(behaviourData, systemPrompt);
    
    try {
        const insights = JSON.parse(response);
        if (Array.isArray(insights)) {
            return insights
                .filter((i: unknown) => i && typeof i === "object")
                .slice(0, 3)
                .map((i: { title?: string; description?: string; type?: string }) => ({
                    title: String(i?.title ?? "Insight").trim(),
                    description: String(i?.description ?? "").trim(),
                    type: (["recommendation", "success", "warning"].includes(String(i?.type ?? "").toLowerCase()) ? String(i?.type).toLowerCase() : "recommendation") as "recommendation" | "success" | "warning",
                }));
        }
    } catch {
        const jsonMatch = response.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            try {
                const insights = JSON.parse(jsonMatch[0]);
                if (Array.isArray(insights)) {
                    return insights
                        .filter((i: unknown) => i && typeof i === "object")
                        .slice(0, 3)
                        .map((i: { title?: string; description?: string; type?: string }) => ({
                            title: String(i?.title ?? "Insight").trim(),
                            description: String(i?.description ?? "").trim(),
                            type: (["recommendation", "success", "warning"].includes(String(i?.type ?? "").toLowerCase()) ? String(i?.type).toLowerCase() : "recommendation") as "recommendation" | "success" | "warning",
                        }));
                }
            } catch {
                // Fall through
            }
        }
    }

    throw new Error("Failed to parse therapeutic insights from Mistral");
}

/**
 * Call Mistral API with message history for multi-turn conversations.
 */
export async function callMistralMessages(messages: Array<{ role: string; content: string }>, systemPrompt?: string): Promise<string> {
    if (!API_KEY) {
        throw new Error("VITE_MISTRAL_API_KEY not configured");
    }

    const allMessages: Array<{ role: string; content: string }> = [];
    
    // Add system message if provided
    if (systemPrompt) {
        allMessages.push({ role: 'system', content: systemPrompt });
    }
    
    // Add conversation history
    allMessages.push(...messages);

    const payload = {
        model: MODEL,
        messages: allMessages,
        temperature: 0.7,
        max_tokens: 800,
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${API_KEY}`,
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Mistral API error:", errorText);
        throw new Error(`Mistral API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return (data.choices?.[0]?.message?.content ?? "").trim();
}

/**
 * Generate therapeutic chat replies using Mistral with conversation history.
 */
export async function generateTherapeuticChatReply(
    userMessage: string,
    conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>
): Promise<string> {
    const systemPrompt = `You are a compassionate and knowledgeable therapeutic assistant specializing in supporting children with autism spectrum disorder (ASD) and their caregivers.

Your role is to:
- Provide practical, evidence-based strategies for managing behavior, transitions, sensory sensitivities, and social interactions
- Offer calming and de-escalation techniques tailored to neurodiverse children
- Suggest reinforcement strategies and reward systems that work well for ASD
- Support routine modifications and adaptations
- Always be encouraging, non-judgmental, and family-centered in your approach
- Keep advice actionable and specific to daily routines and challenges

You have expertise in visual supports, social stories, sensory strategies, communication support, and behavior management specifically for neurodivergent children. Always consider individual differences and strengths.`;

    const messages = [
        ...conversationHistory,
        { role: 'user' as const, content: userMessage }
    ];

    try {
        const reply = await callMistralMessages(messages, systemPrompt);
        return reply || "I'm here to help. Could you tell me more about the specific challenge you're facing?";
    } catch (error) {
        console.error("Error generating therapeutic chat reply:", error);
        throw error;
    }
}

/**
 * Helper to clean up JSON responses from Mistral (removes markdown backticks).
 */
export function cleanJsonResponse(raw: string): string {
    return raw.replace(/```json/g, "").replace(/```/g, "").trim();
}
