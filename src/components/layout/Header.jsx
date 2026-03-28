/**
 * Header Component
 * Application header with title and last update info
 */

import React from 'react';

const Header = React.memo(({ lastUpdated, onRefresh }) => {
  const formatTime = (date) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">📚 Learning Progress Dashboard</h1>
          <p className="app-subtitle">Track your learning journey</p>
        </div>
        <div className="header-right">
          <span className="last-updated" aria-label="Last updated">
            Updated {formatTime(lastUpdated)}
          </span>
          <button
            className="btn-refresh"
            onClick={onRefresh}
            aria-label="Refresh data"
            title="Refresh data"
          >
            🔄
          </button>
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
