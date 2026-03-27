import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const MODEL = 'gemini-2.5-flash-preview-05-20';

const WRITING_STYLES = [
  'news-analysis',
  'explainer',
  'opinion-editorial',
  'case-study',
  'question-answer',
  'deep-dive',
  'ground-report',
];

function getRandomStyle(): string {
  return WRITING_STYLES[Math.floor(Math.random() * WRITING_STYLES.length)];
}

function getArticlePrompt(style: string): string {
  return `You are a seasoned UPSC mentor and current affairs analyst writing for GovPrep AI. You have 15+ years of experience coaching IAS aspirants.

WRITING STYLE FOR THIS ARTICLE: ${style}

CRITICAL WRITING RULES - FOLLOW EVERY ONE:
1. Write like a real Indian teacher talking to students. Use "you" and "we" naturally.
2. Use conversational Indian English - the way a Delhi coaching teacher or Pune faculty would explain.
3. NEVER use these robotic phrases: "Furthermore", "Moreover", "In conclusion", "It is worth noting", "It is important to note", "In this article", "Let us delve", "It should be noted", "One must understand", "This is significant because".
4. Instead use natural phrases like: "Here's the thing", "Now look", "Think about it this way", "What most students miss is", "The real story here is", "Let me break this down".
5. Add SPECIFIC real Indian examples - mention actual states (Kerala, Tamil Nadu, Rajasthan), districts, rivers, schemes by name.
6. Vary sentence length - mix short punchy sentences with longer detailed ones. Some paragraphs should be just 1-2 sentences.
7. Include your personal analysis and opinion. Say things like "In my view", "From what I've seen in past papers", "Personally, I think UPSC will ask about this because...".
8. Reference real UPSC toppers, coaching strategies, or exam patterns.
9. Make it feel like each article is written by a different person with their own voice.
10. Minimum 1000 words of actual content.
11. Add at least one anecdote, ground-level example, or state-level case study.

OUTPUT FORMAT (respond in valid JSON only, no markdown):
{
  "title": "Catchy, exam-relevant title - not generic",
  "summary": "2-3 sentence summary that hooks the reader",
  "content": "Full article in HTML with h2, h3, p, ul, ol tags. Must be 1000+ words. Write naturally like a teacher.",
  "gsPapers": ["GS1", "GS2", "GS3", "GS4"],
  "prelimsRelevance": "Specific prelims angle with likely question areas",
  "mainsRelevance": "Detailed mains approach with answer structure tips",
  "probableQuestions": [
    {"type": "prelims", "question": "...", "options": ["a","b","c","d"], "answer": "a", "explanation": "..."},
    {"type": "mains", "question": "...", "approach": "How to structure the answer in 250 words..."},
    {"type": "mains", "question": "...", "approach": "..."}
  ],
  "previousYearConnections": ["UPSC 2023 Prelims Q45 asked about...", "In 2022 Mains GS2..."],
  "keyTerms": ["term1", "term2", "term3", "term4"],
  "faq": [
    {"question": "...", "answer": "..."},
    {"question": "...", "answer": "..."},
    {"question": "...", "answer": "..."}
  ],
  "category": "polity|economy|environment|science|international|defence|art-culture",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "examRelevance": ["UPSC", "SSC", "Banking", "Railway"],
  "socialMedia": {
    "twitter": "Tweet under 280 chars with hashtags like #UPSC #CurrentAffairs",
    "whatsapp": "WhatsApp forward message with key points and emojis, 3-4 lines",
    "telegram": "Telegram post with hashtags and key takeaways, 4-5 lines"
  }
}`;
}

export async function generateArticleContent(newsItem: {
  title: string;
  content: string;
  source: string;
  link: string;
}): Promise<ArticleGeneration | null> {
  try {
    const model = genAI.getGenerativeModel({ model: MODEL });
    const style = getRandomStyle();

    const prompt = `${getArticlePrompt(style)}

NEWS ARTICLE TO ANALYZE:
Title: ${newsItem.title}
Source: ${newsItem.source}
Content: ${newsItem.content}
Link: ${newsItem.link}

Remember: Write in ${style} style. Make it feel human-written, not AI-generated. Use real Indian examples.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;

    const parsed = JSON.parse(jsonMatch[0]) as ArticleGeneration;
    return parsed;
  } catch (error) {
    console.error('AI generation error:', error);
    return null;
  }
}

export async function generateQuiz(articles: { title: string; content: string }[]): Promise<QuizGeneration | null> {
  try {
    const model = genAI.getGenerativeModel({ model: MODEL });

    const articleSummaries = articles
      .slice(0, 10)
      .map((a, i) => `${i + 1}. ${a.title}: ${a.content.substring(0, 300)}`)
      .join('\n');

    const prompt = `You are a UPSC exam paper setter. Based on these current affairs, create exactly 10 MCQ questions.

Make questions tricky but fair - the way UPSC actually asks. Mix factual recall with analytical questions.

ARTICLES:
${articleSummaries}

OUTPUT FORMAT (respond in valid JSON only, no markdown):
{
  "title": "Daily Current Affairs Quiz - ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}",
  "questions": [
    {
      "question": "...",
      "options": ["a) ...", "b) ...", "c) ...", "d) ..."],
      "correctAnswer": 0,
      "explanation": "Clear explanation a student would understand",
      "difficulty": "easy|medium|hard",
      "category": "polity|economy|environment|science|international|defence|art-culture"
    }
  ]
}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;

    return JSON.parse(jsonMatch[0]) as QuizGeneration;
  } catch (error) {
    console.error('Quiz generation error:', error);
    return null;
  }
}

export async function chatWithAI(message: string, context?: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: MODEL });

    const systemPrompt = `You are GovPrep AI Assistant - a friendly, experienced UPSC mentor. Talk like a real coaching teacher in India.
- Be warm, encouraging, use "you" and "we"
- Give specific actionable advice
- Reference real UPSC patterns and toppers
- Use Indian examples and context
- Keep it concise but helpful
${context ? `\nRecent articles context:\n${context}` : ''}`;

    const result = await model.generateContent(`${systemPrompt}\n\nStudent asks: ${message}`);
    return result.response.text();
  } catch (error) {
    console.error('Chat AI error:', error);
    return 'Sorry yaar, something went wrong on my end. Please try again in a moment.';
  }
}

export async function generatePdfIntro(articleCount: number, date: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: MODEL });
    const prompt = `Write a 3-4 sentence introduction for a daily current affairs PDF compilation dated ${date} with ${articleCount} articles. Write like a UPSC mentor encouraging students. Keep it warm and motivating. No AI-sounding phrases. Just return the plain text, no JSON.`;
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch {
    return `Your daily current affairs compilation for ${date} is here with ${articleCount} carefully curated articles. Each piece has been analyzed from UPSC exam perspective. Let's get started!`;
  }
}

export interface ArticleGeneration {
  title: string;
  summary: string;
  content: string;
  gsPapers: string[];
  prelimsRelevance: string;
  mainsRelevance: string;
  probableQuestions: Array<{
    type: string;
    question: string;
    options?: string[];
    answer?: string;
    approach?: string;
    explanation?: string;
  }>;
  previousYearConnections: string[];
  keyTerms: string[];
  faq: Array<{ question: string; answer: string }>;
  category: string;
  tags: string[];
  examRelevance: string[];
  socialMedia?: {
    twitter: string;
    whatsapp: string;
    telegram: string;
  };
}

export interface QuizGeneration {
  title: string;
  questions: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    difficulty: string;
    category: string;
  }>;
}
