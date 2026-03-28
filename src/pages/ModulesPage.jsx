/**
 * Modules Page
 * Module-wise progress tracking with filtering capabilities
 */

import React, { useState, useCallback } from 'react';
import ProgressBar from '../components/common/ProgressBar.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator.jsx';
import { useDerivedState } from '../hooks/useDerivedState.js';
import { LEARNING_CATEGORIES } from '../utils/constants.js';

const ModulesPage = React.memo(
  ({ modules, activities, isLoading, onUpdateModule, onAddTime }) => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [expandedModule, setExpandedModule] = useState(null);

    const derivedState = useDerivedState(modules, activities, LEARNING_CATEGORIES, selectedCategory);

    // Handle module progress update
    const handleProgressUpdate = useCallback(
      (moduleId, newValue) => {
        onUpdateModule(moduleId, Math.min(100, Math.max(0, newValue)));
      },
      [onUpdateModule]
    );

    // Handle time addition
    const handleAddTime = useCallback(
      (moduleId) => {
        onAddTime(moduleId, 1); // Add 1 hour
      },
      [onAddTime]
    );

    return (
      <div className="page-container modules-page">
        <LoadingIndicator isLoading={isLoading} message="Updating modules..." />

        <h1 className="page-title">Learning Modules</h1>

        {/* Filter Controls */}
        <section className="filters-section">
          <div className="filter-group">
            <label htmlFor="category-select" className="filter-label">
              Filter by Category:
            </label>
            <select
              id="category-select"
              className="filter-select"
              value={selectedCategory || ''}
              onChange={(e) => setSelectedCategory(e.target.value || null)}
              aria-label="Filter modules by learning category"
            >
              <option value="">All Categories</option>
              {Object.values(LEARNING_CATEGORIES).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {selectedCategory && (
            <div className="filter-info">
              <p>
                Showing {derivedState.filteredModules.length} module
                {derivedState.filteredModules.length !== 1 ? 's' : ''} in{' '}
                <strong>{selectedCategory}</strong> - {derivedState.filteredCompletion}% complete
              </p>
            </div>
          )}
        </section>

        {/* Modules Grid */}
        <section className="modules-section">
          <div className="modules-container">
            {derivedState.filteredModules.length > 0 ? (
              derivedState.filteredModules.map((module) => (
                <div key={module.id} className="module-card">
                  <div className="module-header">
                    <div className="module-title-section">
                      <h3 className="module-title">{module.name}</h3>
                      <span className="module-category-badge">{module.category}</span>
                    </div>
                    <button
                      className="expand-btn"
                      onClick={() =>
                        setExpandedModule(
                          expandedModule === module.id ? null : module.id
                        )
                      }
                      aria-label={`${expandedModule === module.id ? 'Collapse' : 'Expand'} ${module.name} details`}
                      aria-expanded={expandedModule === module.id}
                    >
                      {expandedModule === module.id ? '▼' : '▶'}
                    </button>
                  </div>

                  <p className="module-description">{module.description}</p>

                  {/* Progress Bar */}
                  <div className="module-progress">
                    <ProgressBar
                      percentage={module.completion}
                      label="Progress"
                      showStatus={true}
                      height="10px"
                      fullWidth
                      ariaLabel={`${module.name} progress: ${module.completion}%`}
                    />
                  </div>

                  {/* Module Stats */}
                  <div className="module-stats">
                    <div className="stat-item">
                      <span className="stat-label">Time Spent:</span>
                      <span className="stat-value">{module.timespent}h</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Last Updated:</span>
                      <span className="stat-value">
                        {module.lastUpdated
                          ? new Date(module.lastUpdated).toLocaleDateString()
                          : 'N/A'}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Activities */}
                  {expandedModule === module.id && (
                    <div className="module-details">
                      <h4 className="activities-title">Activities</h4>
                      <div className="activities-list">
                        {module.activities && module.activities.length > 0 ? (
                          module.activities.map((activity) => (
                            <div key={activity.id} className="activity-item">
                              <span className="activity-name">{activity.name}</span>
                              <ProgressBar
                                percentage={activity.completion}
                                showLabel={false}
                                showStatus={false}
                                height="6px"
                                ariaLabel={`${activity.name}: ${activity.completion}%`}
                              />
                            </div>
                          ))
                        ) : (
                          <p className="no-activities">No activities recorded</p>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="module-actions">
                        <button
                          className="btn btn-primary"
                          onClick={() =>
                            handleProgressUpdate(module.id, module.completion + 10)
                          }
                          aria-label={`Increase ${module.name} progress by 10%`}
                        >
                          ➕ Add 10%
                        </button>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleAddTime(module.id)}
                          aria-label={`Add 1 hour to ${module.name}`}
                        >
                          ⏱️ Add 1h
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="empty-state">
                <p>No modules found in this category.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }
);

ModulesPage.displayName = 'ModulesPage';

export default ModulesPage;
