// Readiness score calculator

import { getDetectedCategories } from './skillExtractor';

export function calculateReadinessScore(company, role, jdText, skills) {
  let score = 35; // Base score

  // +5 per detected category (max 30)
  const categories = getDetectedCategories(skills);
  const categoryBonus = Math.min(categories.length * 5, 30);
  score += categoryBonus;

  // +10 if company name provided
  if (company && company.trim().length > 0) {
    score += 10;
  }

  // +10 if role provided
  if (role && role.trim().length > 0) {
    score += 10;
  }

  // +10 if JD length > 800 chars
  if (jdText && jdText.length > 800) {
    score += 10;
  }

  // Cap at 100
  return Math.min(score, 100);
}

export function getScoreBreakdown(company, role, jdText, skills) {
  const categories = getDetectedCategories(skills);
  
  return {
    base: 35,
    categoryBonus: Math.min(categories.length * 5, 30),
    categoriesDetected: categories.length,
    companyBonus: (company && company.trim().length > 0) ? 10 : 0,
    roleBonus: (role && role.trim().length > 0) ? 10 : 0,
    jdLengthBonus: (jdText && jdText.length > 800) ? 10 : 0,
    jdLength: jdText ? jdText.length : 0,
    total: calculateReadinessScore(company, role, jdText, skills)
  };
}
