/**
 * Mock Data Generator
 * Simulates real student progress data
 */

import { MODULES, LEARNING_CATEGORIES } from './constants.js';

/**
 * Generate initial progress data for all modules
 * @returns {Array} Array of module progress objects
 */
export const generateMockProgressData = () => [
  {
    ...MODULES.REACT,
    completion: 85,
    timespent: 42, // hours
    lastUpdated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    activities: [
      { id: 'a1', name: 'Hooks Introduction', completion: 100 },
      { id: 'a2', name: 'State Management', completion: 85 },
      { id: 'a3', name: 'Context API', completion: 70 },
      { id: 'a4', name: 'Custom Hooks', completion: 60 },
    ],
  },
  {
    ...MODULES.JAVASCRIPT,
    completion: 72,
    timespent: 38,
    lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    activities: [
      { id: 'a5', name: 'ES6 Syntax', completion: 100 },
      { id: 'a6', name: 'Promises & Async', completion: 80 },
      { id: 'a7', name: 'Closures', completion: 60 },
      { id: 'a8', name: 'Prototypes', completion: 45 },
    ],
  },
  {
    ...MODULES.CSS,
    completion: 65,
    timespent: 25,
    lastUpdated: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    activities: [
      { id: 'a9', name: 'Flexbox', completion: 95 },
      { id: 'a10', name: 'Grid Layout', completion: 80 },
      { id: 'a11', name: 'Responsive Design', completion: 55 },
      { id: 'a12', name: 'CSS Animations', completion: 35 },
    ],
  },
  {
    ...MODULES.NODEJS,
    completion: 58,
    timespent: 32,
    lastUpdated: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    activities: [
      { id: 'a13', name: 'Express Basics', completion: 85 },
      { id: 'a14', name: 'Middleware', completion: 70 },
      { id: 'a15', name: 'Routing', completion: 65 },
      { id: 'a16', name: 'Authentication', completion: 30 },
    ],
  },
  {
    ...MODULES.DATABASE,
    completion: 48,
    timespent: 20,
    lastUpdated: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    activities: [
      { id: 'a17', name: 'SQL Basics', completion: 90 },
      { id: 'a18', name: 'Joins & Queries', completion: 55 },
      { id: 'a19', name: 'Indexes', completion: 40 },
      { id: 'a20', name: 'Optimization', completion: 15 },
    ],
  },
  {
    ...MODULES.DOCKER,
    completion: 35,
    timespent: 15,
    lastUpdated: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    activities: [
      { id: 'a21', name: 'Docker Intro', completion: 75 },
      { id: 'a22', name: 'Images & Containers', completion: 50 },
      { id: 'a23', name: 'Docker Compose', completion: 20 },
      { id: 'a24', name: 'Orchestration', completion: 10 },
    ],
  },
];

/**
 * Generate historical trend data for charts
 * @returns {Array} Array of weekly progress data
 */
export const generateTrendData = () => {
  const weeks = [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 28);

  for (let i = 0; i < 4; i++) {
    const weekStart = new Date(startDate);
    weekStart.setDate(weekStart.getDate() + i * 7);
    const weekLabel = `Week ${i + 1}`;

    weeks.push({
      week: weekLabel,
      date: weekStart.toISOString().split('T')[0],
      frontend: 35 + i * 15 + Math.random() * 10,
      backend: 20 + i * 12 + Math.random() * 8,
      database: 15 + i * 10 + Math.random() * 7,
      devops: 10 + i * 8 + Math.random() * 5,
    });
  }

  return weeks;
};

/**
 * Generate activity history for detailed analytics
 * @returns {Array} Array of activity records
 */
export const generateActivityHistory = () => {
  const activities = [];
  const activityTypes = ['Completed', 'In Progress', 'Started'];

  const moduleIds = Object.values(MODULES).map((m) => m.id);

  for (let i = 0; i < 12; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    activities.push({
      id: `act-${i}`,
      moduleId: moduleIds[Math.floor(Math.random() * moduleIds.length)],
      type: activityTypes[Math.floor(Math.random() * activityTypes.length)],
      timestamp: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
      duration: Math.floor(Math.random() * 4) + 1, // 1-4 hours
    });
  }

  return activities.sort((a, b) => b.timestamp - a.timestamp);
};
