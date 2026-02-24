// Skill extraction utility - detects keywords from JD text

const SKILL_CATEGORIES = {
  'Core CS': {
    keywords: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'Data Structures', 'Algorithms', 'Object Oriented', 'Database', 'Operating System'],
    skills: []
  },
  'Languages': {
    keywords: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Golang', 'Ruby', 'PHP', 'Swift', 'Kotlin'],
    skills: []
  },
  'Web': {
    keywords: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'Angular', 'Vue', 'HTML', 'CSS', 'Bootstrap', 'Tailwind', 'Django', 'Flask', 'Spring', 'ASP.NET'],
    skills: []
  },
  'Data': {
    keywords: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'DynamoDB', 'Cassandra', 'Oracle', 'Firebase'],
    skills: []
  },
  'Cloud/DevOps': {
    keywords: ['AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Terraform', 'Ansible', 'Linux', 'Ubuntu', 'CentOS'],
    skills: []
  },
  'Testing': {
    keywords: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Chai', 'Cucumber', 'Postman', 'API Testing', 'Unit Testing'],
    skills: []
  }
};

const GENERAL_FRESHER_STACK = {
  'Core CS': ['DSA', 'OOP', 'DBMS'],
  'Languages': ['Java', 'Python'],
  'Web': ['HTML', 'CSS', 'JavaScript'],
  'Data': ['SQL'],
  'Cloud/DevOps': [],
  'Testing': []
};

export function extractSkills(jdText) {
  if (!jdText || jdText.trim().length === 0) {
    return { ...GENERAL_FRESHER_STACK, isGeneral: true };
  }

  const text = jdText.toLowerCase();
  const detectedSkills = {};
  let hasAnySkill = false;

  // Reset categories
  Object.keys(SKILL_CATEGORIES).forEach(category => {
    detectedSkills[category] = [];
  });

  // Detect skills
  Object.entries(SKILL_CATEGORIES).forEach(([category, data]) => {
    data.keywords.forEach(keyword => {
      // Escape special regex characters in keyword
      const escapedKeyword = keyword.toLowerCase()
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/\./g, '\\.');
      const regex = new RegExp(`\\b${escapedKeyword}(?:\\.js)?\\b`, 'i');
      if (regex.test(text)) {
        detectedSkills[category].push(keyword);
        hasAnySkill = true;
      }
    });
  });

  // Remove duplicates within each category
  Object.keys(detectedSkills).forEach(category => {
    detectedSkills[category] = [...new Set(detectedSkills[category])];
  });

  // If no skills detected, return general fresher stack
  if (!hasAnySkill) {
    return { ...GENERAL_FRESHER_STACK, isGeneral: true };
  }

  return { ...detectedSkills, isGeneral: false };
}

export function getDetectedCategories(skills) {
  return Object.entries(skills)
    .filter(([key, value]) => key !== 'isGeneral' && value.length > 0)
    .map(([category]) => category);
}
