import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const ARTICLE_PROMPT = `You are an expert UPSC current affairs content writer for GovPrep AI.
Given the following news article, create a comprehensive UPSC-focused analysis.

REQUIREMENTS:
- Minimum 800 words
- UPSC exam focused perspective
- Clear, structured format
- Include all sections below

OUTPUT FORMAT (respond in valid JSON):
{
  "title": "UPSC-focused title",
  "summary": "2-3 sentence summary",
  "content": "Full article in HTML format with proper headings (h2, h3), paragraphs, lists",
  "gsPapers": ["GS1", "GS2", "GS3", "GS4"],
  "prelimsRelevance": "Why this is relevant for Prelims",
  "mainsRelevance": "Why this is relevant for Mains with answer approach",
  "probableQuestions": [
    {"type": "prelims", "question": "...", "options": ["a","b","c","d"], "answer": "a", "explanation": "..."},
    {"type": "mains", "question": "...", "approach": "..."},
    {"type": "mains", "question": "...", "approach": "..."}
  ],
  "previousYearConnections": ["PYQ connection 1", "PYQ connection 2"],
  "keyTerms": ["term1", "term2"],
  "faq": [
    {"question": "...", "answer": "..."},
    {"question": "...", "answer": "..."},
    {"question": "...", "answer": "..."}
  ],
  "category": "one of: polity, economy, environment, science, international, defence, art-culture",
  "tags": ["tag1", "tag2", "tag3"],
  "examRelevance": ["UPSC", "SSC", "Banking", "Railway"]
}`;

export async function generateArticleContent(newsItem: {
  title: string;
  content: string;
  source: string;
  link: string;
}): Promise<ArticleGeneration | null> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `${ARTICLE_PROMPT}

NEWS ARTICLE:
Title: ${newsItem.title}
Source: ${newsItem.source}
Content: ${newsItem.content}
Link: ${newsItem.link}`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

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
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const articleSummaries = articles
      .slice(0, 10)
      .map((a, i) => `${i + 1}. ${a.title}: ${a.content.substring(0, 300)}`)
      .join('\n');

    const prompt = `Based on these current affairs articles, generate a daily quiz of exactly 10 MCQ questions for UPSC aspirants.

ARTICLES:
${articleSummaries}

OUTPUT FORMAT (respond in valid JSON):
{
  "title": "Daily Current Affairs Quiz - [Date]",
  "questions": [
    {
      "question": "...",
      "options": ["a) ...", "b) ...", "c) ...", "d) ..."],
      "correctAnswer": 0,
      "explanation": "Detailed explanation",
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
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const systemPrompt = `You are GovPrep AI Assistant, an expert tutor for Indian government exam preparation (UPSC, SSC, Banking, Railway).
You help students with:
- Current affairs doubts
- UPSC syllabus topics
- Answer writing tips
- Strategy guidance
- Subject-specific queries

Keep answers concise, exam-focused, and include relevant examples.
${context ? `\nContext from recent articles:\n${context}` : ''}`;

    const result = await model.generateContent(`${systemPrompt}\n\nStudent Question: ${message}`);
    return result.response.text();
  } catch (error) {
    console.error('Chat AI error:', error);
    return 'I apologize, I am having trouble processing your request. Please try again.';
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
