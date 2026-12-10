
import Resolver from '@forge/resolver';

const resolver = new Resolver();

resolver.define('askCampusQuestion', async (req) => {
    const question = req.payload.question;

    if (!question || !question.trim()) {
        return 'Please enter a question first.';
    }

    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error('Gemini API key is not configured.');
        }

        const models = [
            'gemini-3.5-flash-lite',
            'gemini-3.8-flash'
        ];

        for (const model of models) {
            try {
                console.log(`Trying Gemini model: ${model}`);

                const response = await fetch(
                    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'x-goog-api-key': apiKey
                        },
                        signal: AbortSignal.timeout(15000),
                        body: JSON.stringify({
                            systemInstruction: {
                                parts: [{
                                    text: 'You are CampusConnect AI, a friendly student support assistant. Help students with scholarships, exams, academic deadlines, campus facilities and student services. Give clear and practical answers. Never invent college-specific information. If you do not know something, say so honestly.'
                                }]
                            },
                            contents: [{
                                role: 'user',
                                parts: [{ text: question }]
                            }]
                        })
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    const answer = data.candidates?.[0]?.content?.parts
                        ?.map(part => part.text || '')
                        .join('')
                        .trim();

                    if (answer) {
                        console.log(`Gemini response received from ${model}`);
                        return answer;
                    }

                    console.error('Gemini returned no answer:', data);
                    continue;
                }

                console.error(`Gemini ${model} error:`, data);

                if (response.status === 503) {
                    console.log(`Trying fallback model after ${model} returned 503.`);
                    continue;
                }

                if (response.status === 429) {
                    return 'The AI service has reached its request limit. Please try again later.';
                }

                return 'Sorry, the AI service could not answer right now. Please try again.';

            } catch (modelError) {
                console.error(`Model ${model} failed:`, modelError.message);
            }
        }

        return 'Both AI models are temporarily unavailable. Please try again shortly.';

    } catch (error) {
        console.error('CampusConnect error:', error.message);

        return 'Something went wrong while contacting the AI service. Please try again.';
    }
});

export const handler = resolver.getDefinitions();
