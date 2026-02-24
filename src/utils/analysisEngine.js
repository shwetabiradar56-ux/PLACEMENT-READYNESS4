// Analysis engine - generates checklist, plan, and questions based on detected skills

import { getDetectedCategories } from './skillExtractor';

// Round-wise preparation checklist templates
const CHECKLIST_TEMPLATES = {
  'Round 1: Aptitude / Basics': {
    base: [
      'Practice quantitative aptitude problems',
      'Review logical reasoning concepts',
      'Solve verbal ability questions',
      'Time management practice tests'
    ],
    skillBased: {
      'Core CS': ['Review basic CS fundamentals', 'Practice pseudo-code writing'],
      'Languages': ['Syntax review', 'Basic programming exercises'],
      'Web': ['HTTP basics', 'Web fundamentals'],
      'Data': ['Basic database concepts', 'Simple query practice'],
      'Cloud/DevOps': ['Basic Linux commands', 'Cloud concepts overview'],
      'Testing': ['Testing fundamentals', 'Bug reporting basics']
    }
  },
  'Round 2: DSA + Core CS': {
    base: [
      'Arrays and Strings manipulation',
      'Linked List operations',
      'Stack and Queue implementations',
      'Tree and Graph traversals',
      'Sorting and Searching algorithms',
      'Dynamic Programming basics'
    ],
    skillBased: {
      'Core CS': ['OOP principles deep dive', 'DBMS normalization', 'OS concepts', 'Network protocols'],
      'Languages': ['Language-specific optimizations', 'Memory management'],
      'Web': ['REST API design', 'Web architecture'],
      'Data': ['Complex SQL queries', 'Database design', 'Indexing strategies'],
      'Cloud/DevOps': ['System design basics', 'Scalability concepts'],
      'Testing': ['Test case design', 'Edge case identification']
    }
  },
  'Round 3: Tech Interview (Projects + Stack)': {
    base: [
      'Prepare project explanations',
      'Review resume thoroughly',
      'Practice system design basics',
      'Behavioral question preparation'
    ],
    skillBased: {
      'Core CS': ['Design patterns', 'Algorithm optimization'],
      'Languages': ['Advanced language features', 'Framework knowledge'],
      'Web': ['Frontend architecture', 'Backend design', 'API integration', 'State management'],
      'Data': ['Database optimization', 'Caching strategies', 'Data modeling'],
      'Cloud/DevOps': ['Microservices architecture', 'Container orchestration', 'CI/CD pipelines'],
      'Testing': ['Automation frameworks', 'Performance testing', 'Security testing']
    }
  },
  'Round 4: Managerial / HR': {
    base: [
      'Company research and background',
      'Role-specific preparation',
      'Career goals articulation',
      'Strengths and weaknesses analysis',
      'Salary negotiation preparation',
      'Questions to ask interviewer'
    ],
    skillBased: {}
  }
};

// 7-day plan template
const PLAN_TEMPLATE = {
  'Day 1': {
    focus: 'Basics + Core CS',
    tasks: [
      'Review fundamental CS concepts',
      'Practice basic aptitude questions',
      'Study OOP principles'
    ]
  },
  'Day 2': {
    focus: 'Core CS Continued',
    tasks: [
      'DBMS concepts review',
      'Operating system basics',
      'Computer networks fundamentals'
    ]
  },
  'Day 3': {
    focus: 'DSA + Coding Practice',
    tasks: [
      'Array and string problems',
      'Linked list implementations',
      'Practice 3-5 medium problems'
    ]
  },
  'Day 4': {
    focus: 'Advanced DSA',
    tasks: [
      'Tree and graph problems',
      'Dynamic programming practice',
      'Sorting algorithm review'
    ]
  },
  'Day 5': {
    focus: 'Project + Resume Alignment',
    tasks: [
      'Review project architecture',
      'Prepare project explanations',
      'Align resume with JD requirements'
    ]
  },
  'Day 6': {
    focus: 'Mock Interview Questions',
    tasks: [
      'Technical mock interview',
      'Behavioral question practice',
      'System design discussion'
    ]
  },
  'Day 7': {
    focus: 'Revision + Weak Areas',
    tasks: [
      'Review weak topics',
      'Quick revision of all concepts',
      'Relaxation and confidence building'
    ]
  }
};

// Question templates based on skills
const QUESTION_TEMPLATES = {
  'DSA': [
    'How would you optimize search in sorted data?',
    'Explain the difference between array and linked list.',
    'When would you use a hash table over a tree?',
    'How do you detect a cycle in a linked list?',
    'Explain dynamic programming with an example.'
  ],
  'OOP': [
    'Explain the four pillars of OOP.',
    'What is polymorphism and how is it implemented?',
    'Difference between abstraction and encapsulation?',
    'Explain inheritance and its types.'
  ],
  'DBMS': [
    'Explain normalization and its forms.',
    'What are indexes and when do they help?',
    'Difference between SQL and NoSQL databases?',
    'Explain ACID properties.'
  ],
  'SQL': [
    'Explain indexing and when it helps.',
    'Write a query to find the second highest salary.',
    'What are JOINs and explain different types?',
    'Difference between WHERE and HAVING clause?'
  ],
  'React': [
    'Explain state management options in React.',
    'What are hooks and how do they work?',
    'Difference between useEffect and useLayoutEffect?',
    'How do you optimize React application performance?'
  ],
  'Node.js': [
    'Explain the event loop in Node.js.',
    'What is middleware in Express?',
    'How do you handle errors in Node.js?',
    'Difference between callbacks and promises?'
  ],
  'Java': [
    'Explain JVM, JRE, and JDK.',
    'What is the difference between String and StringBuilder?',
    'Explain multithreading in Java.',
    'What are Java 8 features you have used?'
  ],
  'Python': [
    'Explain list comprehension with an example.',
    'What are decorators in Python?',
    'Difference between list and tuple?',
    'Explain GIL and its impact.'
  ],
  'AWS': [
    'Explain different AWS compute services.',
    'What is S3 and what are its use cases?',
    'Difference between EC2 and Lambda?',
    'How do you ensure high availability in AWS?'
  ],
  'Docker': [
    'What is a container and how does it work?',
    'Difference between Docker and VM?',
    'Explain Docker compose.',
    'How do you optimize Docker images?'
  ],
  'Testing': [
    'Explain different types of testing.',
    'What is TDD and how do you practice it?',
    'Difference between unit and integration testing?',
    'How do you automate API testing?'
  ],
  'System Design': [
    'Design a URL shortener.',
    'How would you design a chat application?',
    'Explain load balancing strategies.',
    'Design a caching system.'
  ],
  'General': [
    'Tell me about yourself.',
    'Why do you want to join our company?',
    'What are your strengths and weaknesses?',
    'Where do you see yourself in 5 years?',
    'Describe a challenging project you worked on.'
  ]
};

export function generateChecklist(skills) {
  const categories = getDetectedCategories(skills);
  const checklist = {};

  Object.entries(CHECKLIST_TEMPLATES).forEach(([round, data]) => {
    const items = [...data.base];
    
    categories.forEach(category => {
      if (data.skillBased[category]) {
        items.push(...data.skillBased[category]);
      }
    });

    // Remove duplicates and limit to 8 items
    checklist[round] = [...new Set(items)].slice(0, 8);
  });

  return checklist;
}

export function generatePlan(skills) {
  const categories = getDetectedCategories(skills);
  const plan = JSON.parse(JSON.stringify(PLAN_TEMPLATE));

  // Adapt plan based on detected skills
  if (categories.includes('Web')) {
    plan['Day 5'].tasks.push('Review frontend framework concepts');
    plan['Day 5'].tasks.push('Practice API integration scenarios');
  }

  if (categories.includes('Data')) {
    plan['Day 2'].tasks.push('Advanced SQL query practice');
    plan['Day 3'].tasks.push('Database design problems');
  }

  if (categories.includes('Cloud/DevOps')) {
    plan['Day 2'].tasks.push('Cloud service overview');
    plan['Day 6'].tasks.push('Infrastructure design discussion');
  }

  if (categories.includes('Testing')) {
    plan['Day 5'].tasks.push('Test case design practice');
    plan['Day 6'].tasks.push('Automation framework discussion');
  }

  return plan;
}

export function generateQuestions(skills) {
  const detectedSkills = [];
  
  Object.entries(skills).forEach(([category, skillList]) => {
    if (category !== 'isGeneral') {
      skillList.forEach(skill => {
        detectedSkills.push(skill);
      });
    }
  });

  const questions = new Set();

  // Add questions based on detected skills
  detectedSkills.forEach(skill => {
    const normalizedSkill = skill.replace(/\.js/g, '').replace(/\s+/g, '');
    
    Object.entries(QUESTION_TEMPLATES).forEach(([key, qs]) => {
      if (normalizedSkill.toLowerCase().includes(key.toLowerCase()) || 
          key.toLowerCase().includes(normalizedSkill.toLowerCase())) {
        qs.forEach(q => questions.add(q));
      }
    });
  });

  // Add category-based questions
  const categories = getDetectedCategories(skills);
  categories.forEach(category => {
    if (QUESTION_TEMPLATES[category]) {
      QUESTION_TEMPLATES[category].forEach(q => questions.add(q));
    }
  });

  // Add general questions
  QUESTION_TEMPLATES['General'].forEach(q => questions.add(q));

  // Return 10 questions
  return Array.from(questions).slice(0, 10);
}
