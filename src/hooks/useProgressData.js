/**
 * Custom Hook: useProgressData
 * Manages overall progress data state and async updates
 * Implements optimistic UI updates and loading indicators
 */

import { useState, useCallback, useEffect } from 'react';
import { generateMockProgressData, generateTrendData, generateActivityHistory } from '../utils/mockData.js';

/**
 * Hook to manage progress data with async updates
 * @returns {Object} Progress data, loading state, update function
 */
export const useProgressData = () => {
  const [modules, setModules] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Initialize data on mount
  useEffect(() => {
    loadInitialData();
  }, []);

  /**
   * Load initial data (simulate async operation)
   */
  const loadInitialData = useCallback(() => {
    setIsLoading(true);

    // Simulate API delay
    setTimeout(() => {
      setModules(generateMockProgressData());
      setTrendData(generateTrendData());
      setActivities(generateActivityHistory());
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 800);
  }, []);

  /**
   * Update a module's progress with optimistic UI
   * @param {String} moduleId - Module identifier
   * @param {Number} newCompletion - New completion percentage (0-100)
   */
  const updateModuleProgress = useCallback((moduleId, newCompletion) => {
    // Optimistic update
    setModules((prevModules) =>
      prevModules.map((module) =>
        module.id === moduleId
          ? { ...module, completion: Math.min(newCompletion, 100) }
          : module
      )
    );

    // Simulate async operation
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 500);
  }, []);

  /**
   * Update time spent on a module
   * @param {String} moduleId - Module identifier
   * @param {Number} additionalTime - Additional time to add (in hours)
   */
  const addModuleTime = useCallback((moduleId, additionalTime) => {
    setModules((prevModules) =>
      prevModules.map((module) =>
        module.id === moduleId
          ? {
              ...module,
              timespent: (module.timespent || 0) + additionalTime,
            }
          : module
      )
    );

    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 400);
  }, []);

  /**
   * Add a new activity record
   * @param {String} moduleId - Module identifier
   * @param {String} type - Activity type
   * @param {Number} duration - Duration in hours
   */
  const addActivity = useCallback((moduleId, type = 'In Progress', duration = 1) => {
    const newActivity = {
      id: `act-${Date.now()}`,
      moduleId,
      type,
      timestamp: new Date(),
      duration,
    };

    setActivities((prevActivities) => [newActivity, ...prevActivities]);
  }, []);

  /**
   * Refresh all data (full reload simulation)
   */
  const refreshData = useCallback(() => {
    loadInitialData();
  }, [loadInitialData]);

  return {
    modules,
    trendData,
    activities,
    isLoading,
    lastUpdated,
    updateModuleProgress,
    addModuleTime,
    addActivity,
    refreshData,
  };
};
