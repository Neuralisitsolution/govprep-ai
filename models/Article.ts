import mongoose, { Schema, type Document } from 'mongoose';

export interface IArticle extends Document {
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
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
  examRelevance: string[];
  socialMedia?: {
    twitter: string;
    whatsapp: string;
    telegram: string;
  };
  source: string;
  sourceUrl: string;
  qualityScore: number;
  edition: 'morning' | 'afternoon' | 'evening';
  views: number;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ArticleSchema = new Schema<IArticle>(
  {
    title: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    summary: { type: String, required: true },
    content: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['polity', 'economy', 'environment', 'science', 'international', 'defence', 'art-culture'],
      index: true,
    },
    tags: [{ type: String, index: true }],
    gsPapers: [{ type: String }],
    prelimsRelevance: { type: String },
    mainsRelevance: { type: String },
    probableQuestions: [
      {
        type: { type: String },
        question: String,
        options: [String],
        answer: String,
        approach: String,
        explanation: String,
      },
    ],
    previousYearConnections: [{ type: String }],
    keyTerms: [{ type: String }],
    faq: [{ question: String, answer: String }],
    examRelevance: [{ type: String }],
    socialMedia: {
      twitter: { type: String },
      whatsapp: { type: String },
      telegram: { type: String },
    },
    source: { type: String, required: true },
    sourceUrl: { type: String },
    qualityScore: { type: Number, default: 0 },
    edition: { type: String, enum: ['morning', 'afternoon', 'evening'], default: 'morning' },
    views: { type: Number, default: 0 },
    publishedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

ArticleSchema.index({ title: 'text', summary: 'text', content: 'text', tags: 'text' });
ArticleSchema.index({ publishedAt: -1, category: 1 });

export default mongoose.models.Article || mongoose.model<IArticle>('Article', ArticleSchema);
