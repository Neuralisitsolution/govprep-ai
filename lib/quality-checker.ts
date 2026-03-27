import type { ArticleGeneration } from './ai-engine';

interface QualityResult {
  score: number;
  passed: boolean;
  issues: string[];
}

const ROBOTIC_PHRASES = [
  'furthermore',
  'moreover',
  'in conclusion',
  'it is worth noting',
  'it is important to note',
  'it should be noted',
  'in this article',
  'let us delve',
  'one must understand',
  'this is significant because',
  'it is imperative',
  'it is crucial',
  'needless to say',
  'as we navigate',
];

export function checkArticleQuality(article: ArticleGeneration): QualityResult {
  const issues: string[] = [];
  let score = 100;

  const plainText = article.content.replace(/<[^>]*>/g, '');
  const wordCount = plainText.split(/\s+/).length;

  // Content length (minimum 1000 words for human-like content)
  if (wordCount < 800) {
    score -= 20;
    issues.push(`Content too short: ${wordCount} words (minimum 800)`);
  } else if (wordCount < 1000) {
    score -= 8;
    issues.push(`Content slightly short: ${wordCount} words (target 1000+)`);
  }

  // Title quality
  if (!article.title || article.title.length < 15) {
    score -= 8;
    issues.push('Title is too short or missing');
  }

  // Summary quality
  if (!article.summary || article.summary.length < 50) {
    score -= 5;
    issues.push('Summary is too short');
  }

  // GS Paper tagging
  if (!article.gsPapers || article.gsPapers.length === 0) {
    score -= 8;
    issues.push('No GS Paper tagging');
  }

  // Prelims/Mains relevance
  if (!article.prelimsRelevance || article.prelimsRelevance.length < 30) {
    score -= 5;
    issues.push('Prelims relevance inadequate');
  }
  if (!article.mainsRelevance || article.mainsRelevance.length < 30) {
    score -= 5;
    issues.push('Mains relevance inadequate');
  }

  // Probable questions (need 3+)
  if (!article.probableQuestions || article.probableQuestions.length < 3) {
    score -= 8;
    issues.push('Need at least 3 probable questions');
  }

  // PYQ connections
  if (!article.previousYearConnections || article.previousYearConnections.length === 0) {
    score -= 3;
    issues.push('No PYQ connections');
  }

  // FAQ
  if (!article.faq || article.faq.length < 3) {
    score -= 3;
    issues.push('Need at least 3 FAQs');
  }

  // Category validation
  const validCategories = ['polity', 'economy', 'environment', 'science', 'international', 'defence', 'art-culture'];
  if (!article.category || !validCategories.includes(article.category)) {
    score -= 5;
    issues.push('Invalid category');
  }

  // Tags
  if (!article.tags || article.tags.length < 3) {
    score -= 3;
    issues.push('Need at least 3 tags');
  }

  // Key terms
  if (!article.keyTerms || article.keyTerms.length < 2) {
    score -= 3;
    issues.push('Need at least 2 key terms');
  }

  // Exam relevance
  if (!article.examRelevance || article.examRelevance.length === 0) {
    score -= 3;
    issues.push('No exam relevance specified');
  }

  // Check for robotic AI phrases
  const lowerContent = plainText.toLowerCase();
  let roboticCount = 0;
  for (const phrase of ROBOTIC_PHRASES) {
    if (lowerContent.includes(phrase)) {
      roboticCount++;
    }
  }
  if (roboticCount > 2) {
    score -= roboticCount * 3;
    issues.push(`Contains ${roboticCount} robotic AI phrases`);
  }

  // Check for placeholder values
  if (article.content.includes('undefined') || article.content.includes('null')) {
    score -= 10;
    issues.push('Contains placeholder values');
  }

  // Social media content bonus/penalty
  if (article.socialMedia?.twitter && article.socialMedia?.whatsapp) {
    score = Math.min(100, score + 2);
  }

  return {
    score: Math.max(0, score),
    passed: score >= 85,
    issues,
  };
}
