import type { ArticleGeneration } from './ai-engine';

interface QualityResult {
  score: number;
  passed: boolean;
  issues: string[];
}

export function checkArticleQuality(article: ArticleGeneration): QualityResult {
  const issues: string[] = [];
  let score = 100;

  // Check content length (minimum 800 words)
  const wordCount = article.content.replace(/<[^>]*>/g, '').split(/\s+/).length;
  if (wordCount < 800) {
    score -= 20;
    issues.push(`Content too short: ${wordCount} words (minimum 800)`);
  } else if (wordCount < 1000) {
    score -= 5;
  }

  // Check title
  if (!article.title || article.title.length < 10) {
    score -= 10;
    issues.push('Title is too short or missing');
  }

  // Check summary
  if (!article.summary || article.summary.length < 50) {
    score -= 5;
    issues.push('Summary is too short or missing');
  }

  // Check GS Paper tagging
  if (!article.gsPapers || article.gsPapers.length === 0) {
    score -= 10;
    issues.push('No GS Paper tagging');
  }

  // Check Prelims relevance
  if (!article.prelimsRelevance || article.prelimsRelevance.length < 20) {
    score -= 5;
    issues.push('Prelims relevance section is inadequate');
  }

  // Check Mains relevance
  if (!article.mainsRelevance || article.mainsRelevance.length < 20) {
    score -= 5;
    issues.push('Mains relevance section is inadequate');
  }

  // Check probable questions (need at least 3)
  if (!article.probableQuestions || article.probableQuestions.length < 3) {
    score -= 10;
    issues.push('Need at least 3 probable exam questions');
  }

  // Check PYQ connections
  if (!article.previousYearConnections || article.previousYearConnections.length === 0) {
    score -= 5;
    issues.push('No previous year question connections');
  }

  // Check FAQ
  if (!article.faq || article.faq.length < 3) {
    score -= 5;
    issues.push('Need at least 3 FAQ entries');
  }

  // Check category
  const validCategories = ['polity', 'economy', 'environment', 'science', 'international', 'defence', 'art-culture'];
  if (!article.category || !validCategories.includes(article.category)) {
    score -= 5;
    issues.push('Invalid or missing category');
  }

  // Check tags
  if (!article.tags || article.tags.length < 2) {
    score -= 5;
    issues.push('Need at least 2 tags');
  }

  // Check key terms
  if (!article.keyTerms || article.keyTerms.length === 0) {
    score -= 5;
    issues.push('No key terms identified');
  }

  // Check exam relevance
  if (!article.examRelevance || article.examRelevance.length === 0) {
    score -= 5;
    issues.push('No exam relevance specified');
  }

  // Content quality checks
  if (article.content.includes('undefined') || article.content.includes('null')) {
    score -= 10;
    issues.push('Content contains placeholder values');
  }

  return {
    score: Math.max(0, score),
    passed: score >= 70,
    issues,
  };
}
