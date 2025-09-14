import { useEffect, useState } from 'react';
import useLanguage from '@/locale/useLanguage';
import { useMoney } from '@/settings';
import { request } from '@/request';
import useFetch from '@/hooks/useFetch';
import useOnFetch from '@/hooks/useOnFetch';
import { selectMoneyFormat } from '@/redux/settings/selectors';
import { useSelector } from 'react-redux';

export default function DashboardModule() {
  const translate = useLanguage();
  const { moneyFormatter } = useMoney();
  const money_format_settings = useSelector(selectMoneyFormat);

  const getStatsData = async ({ entity, currency }) => {
    return await request.summary({
      entity,
      options: { currency },
    });
  };

  const {
    result: invoiceResult,
    isLoading: invoiceLoading,
    onFetch: fetchInvoicesStats,
  } = useOnFetch();

  const { result: quoteResult, isLoading: quoteLoading, onFetch: fetchQuotesStats } = useOnFetch();

  const {
    result: paymentResult,
    isLoading: paymentLoading,
    onFetch: fetchPayemntsStats,
  } = useOnFetch();

  const { result: clientResult, isLoading: clientLoading } = useFetch(() =>
    request.summary({ entity: 'client' })
  );

  useEffect(() => {
    const currency = money_format_settings.default_currency_code || null;

    if (currency) {
      fetchInvoicesStats(getStatsData({ entity: 'invoice', currency }));
      fetchQuotesStats(getStatsData({ entity: 'quote', currency }));
      fetchPayemntsStats(getStatsData({ entity: 'payment', currency }));
    }
  }, [money_format_settings.default_currency_code]);

  if (money_format_settings) {
    return (
      <div className="animate-fadeInUp">
        {/* Header */}
        <div className="content-header-interactive">
          <div>
            <h1 className="header-title-interactive">Dashboard</h1>
            <p className="header-subtitle-interactive">Welcome back! Here's what's happening with your business.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid-interactive">
          <div className="stat-card-interactive animate-fadeInUp animate-delay-1">
            <div className="stat-header-interactive">
              <span className="stat-title-interactive">Total Invoices</span>
              <div className="stat-icon-interactive" style={{ background: 'var(--gradient-primary)' }}>📄</div>
            </div>
            <h2 className="stat-value-interactive">
              {invoiceLoading ? '...' : moneyFormatter({ 
                amount: invoiceResult?.total || 0, 
                currency_code: money_format_settings?.default_currency_code 
              })}
            </h2>
            <div className="stat-change-interactive positive">
              <span>↗ +12%</span> from last month
            </div>
          </div>

          <div className="stat-card-interactive animate-fadeInUp animate-delay-2">
            <div className="stat-header-interactive">
              <span className="stat-title-interactive">Total Quotes</span>
              <div className="stat-icon-interactive" style={{ background: 'var(--gradient-secondary)' }}>💰</div>
            </div>
            <h2 className="stat-value-interactive">
              {quoteLoading ? '...' : moneyFormatter({ 
                amount: quoteResult?.total || 0, 
                currency_code: money_format_settings?.default_currency_code 
              })}
            </h2>
            <div className="stat-change-interactive positive">
              <span>↗ +8%</span> from last month
            </div>
          </div>

          <div className="stat-card-interactive animate-fadeInUp animate-delay-3">
            <div className="stat-header-interactive">
              <span className="stat-title-interactive">Paid Amount</span>
              <div className="stat-icon-interactive" style={{ background: 'var(--gradient-accent)' }}>💳</div>
            </div>
            <h2 className="stat-value-interactive">
              {paymentLoading ? '...' : moneyFormatter({ 
                amount: paymentResult?.total || 0, 
                currency_code: money_format_settings?.default_currency_code 
              })}
            </h2>
            <div className="stat-change-interactive positive">
              <span>↗ +15%</span> from last month
            </div>
          </div>

          <div className="stat-card-interactive animate-fadeInUp animate-delay-4">
            <div className="stat-header-interactive">
              <span className="stat-title-interactive">Outstanding</span>
              <div className="stat-icon-interactive" style={{ background: 'var(--gradient-primary)' }}>⏰</div>
            </div>
            <h2 className="stat-value-interactive">
              {invoiceLoading ? '...' : moneyFormatter({ 
                amount: invoiceResult?.total_undue || 0, 
                currency_code: money_format_settings?.default_currency_code 
              })}
            </h2>
            <div className="stat-change-interactive negative">
              <span>↘ -5%</span> from last month
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="content-grid-interactive">
          <div className="content-card-interactive animate-fadeInLeft">
            <div className="card-header-interactive">
              <h3 className="card-title-interactive">Recent Invoices</h3>
              <button className="card-action-interactive">View All</button>
            </div>
            <div className="recent-invoices-interactive">
              <div className="invoice-item-interactive">
                <div className="invoice-info-interactive">
                  <span className="invoice-number-interactive">#INV-001</span>
                  <span className="invoice-client-interactive">Acme Corp</span>
                </div>
                <div className="invoice-amount-interactive">$2,500.00</div>
                <div className="invoice-status-interactive paid">Paid</div>
              </div>
              <div className="invoice-item-interactive">
                <div className="invoice-info-interactive">
                  <span className="invoice-number-interactive">#INV-002</span>
                  <span className="invoice-client-interactive">Tech Solutions</span>
                </div>
                <div className="invoice-amount-interactive">$1,800.00</div>
                <div className="invoice-status-interactive pending">Pending</div>
              </div>
              <div className="invoice-item-interactive">
                <div className="invoice-info-interactive">
                  <span className="invoice-number-interactive">#INV-003</span>
                  <span className="invoice-client-interactive">Global Inc</span>
                </div>
                <div className="invoice-amount-interactive">$3,200.00</div>
                <div className="invoice-status-interactive overdue">Overdue</div>
              </div>
            </div>
          </div>

          <div className="content-card-interactive animate-fadeInRight">
            <div className="card-header-interactive">
              <h3 className="card-title-interactive">Quick Actions</h3>
            </div>
            <div className="quick-actions-interactive">
              <button className="action-btn-interactive">
                <span className="action-icon-interactive">📄</span>
                <span className="action-text-interactive">Create Invoice</span>
              </button>
              <button className="action-btn-interactive">
                <span className="action-icon-interactive">💰</span>
                <span className="action-text-interactive">New Quote</span>
              </button>
              <button className="action-btn-interactive">
                <span className="action-icon-interactive">👥</span>
                <span className="action-text-interactive">Add Customer</span>
              </button>
              <button className="action-btn-interactive">
                <span className="action-icon-interactive">💳</span>
                <span className="action-text-interactive">Record Payment</span>
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="content-card-interactive animate-fadeInUp animate-delay-5">
          <div className="card-header-interactive">
            <h3 className="card-title-interactive">Recent Activity</h3>
            <button className="card-action-interactive">View All</button>
          </div>
          <div className="activity-list-interactive">
            <div className="activity-item-interactive">
              <div className="activity-icon-interactive">📄</div>
              <div className="activity-content-interactive">
                <span className="activity-title-interactive">New invoice created</span>
                <span className="activity-time-interactive">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item-interactive">
              <div className="activity-icon-interactive">💳</div>
              <div className="activity-content-interactive">
                <span className="activity-title-interactive">Payment received</span>
                <span className="activity-time-interactive">4 hours ago</span>
              </div>
            </div>
            <div className="activity-item-interactive">
              <div className="activity-icon-interactive">👥</div>
              <div className="activity-content-interactive">
                <span className="activity-title-interactive">New customer added</span>
                <span className="activity-time-interactive">1 day ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return <div className="loading-shimmer" style={{ height: '400px', borderRadius: '1rem' }}></div>;
  }
}
