import Groq from 'groq-sdk';
import { NextResponse } from 'next/server';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { problem, answer, correctAnswer } = await request.json();

    let promptContent = `You are an expert SAT Math tutor. A student attempted this problem:

Problem: ${problem}

Their answer: ${answer}`;

    if (correctAnswer) {
      promptContent += `\n\nThe correct answer is: ${correctAnswer}`;
    }

    promptContent += `

Please:
1. Tell them if their answer is correct or incorrect
2. Explain the correct solution step-by-step
3. Explain why their answer was wrong (if applicable)
4. Teach the underlying concept
5. Give them a tip to solve similar problems

Be encouraging and clear.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{
        role: 'user',
        content: promptContent
      }],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 1024,
    });

    return NextResponse.json({
      explanation: chatCompletion.choices[0]?.message?.content || 'No response'
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}