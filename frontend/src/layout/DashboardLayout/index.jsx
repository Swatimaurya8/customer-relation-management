import React from 'react';

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-container">
      <aside className="sidebar-interactive">
        <div className="sidebar-header">
          <div className="sidebar-logo">BW</div>
          <h1 className="sidebar-title">BlueWitcher</h1>
          <p className="sidebar-subtitle">CRM Platform</p>
        </div>
        
        <nav>
          <ul className="nav-menu-interactive">
            <li className="nav-item-interactive">
              <a href="/" className="nav-link-interactive active">
                <span className="nav-icon">📊</span>
                Dashboard
              </a>
            </li>
            <li className="nav-item-interactive">
              <a href="/customer" className="nav-link-interactive">
                <span className="nav-icon">👥</span>
                Customers
              </a>
            </li>
            <li className="nav-item-interactive">
              <a href="/invoice" className="nav-link-interactive">
                <span className="nav-icon">📄</span>
                Invoices
              </a>
            </li>
            <li className="nav-item-interactive">
              <a href="/quote" className="nav-link-interactive">
                <span className="nav-icon">💰</span>
                Quotes
              </a>
            </li>
            <li className="nav-item-interactive">
              <a href="/payment" className="nav-link-interactive">
                <span className="nav-icon">💳</span>
                Payments
              </a>
            </li>
            <li className="nav-item-interactive">
              <a href="/settings" className="nav-link-interactive">
                <span className="nav-icon">⚙️</span>
                Settings
              </a>
            </li>
          </ul>
        </nav>
      </aside>
      
      <main className="main-content-interactive">
        {children}
      </main>
    </div>
  );
}
