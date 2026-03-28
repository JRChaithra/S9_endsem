/**
 * Layout Component
 * Main layout wrapper with header and navigation
 */

import React from 'react';
import Header from './Header.jsx';
import Navigation from './Navigation.jsx';

const Layout = React.memo(({ children, lastUpdated, onRefresh, user }) => {
  return (
    <div className="app-layout">
      <Header lastUpdated={lastUpdated} onRefresh={onRefresh} />
      <Navigation user={user} />
      <main className="app-main">
        {children}
      </main>
    </div>
  );
});

Layout.displayName = 'Layout';

export default Layout;
