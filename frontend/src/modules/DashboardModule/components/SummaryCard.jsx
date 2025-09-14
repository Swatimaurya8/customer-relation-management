import { Tag, Divider, Row, Col, Spin, Tooltip } from 'antd';
import { useMoney } from '@/settings';
import { selectMoneyFormat } from '@/redux/settings/selectors';
import { useSelector } from 'react-redux';

export default function AnalyticSummaryCard({ title, tagColor, data, prefix, isLoading = false }) {
  const { moneyFormatter } = useMoney();
  const money_format_settings = useSelector(selectMoneyFormat);
  return (
    <Col
      className="gutter-row"
      xs={{ span: 24 }}
      sm={{ span: 12 }}
      md={{ span: 12 }}
      lg={{ span: 6 }}
    >
      <div
        className="stat-card-interactive"
        style={{ minHeight: '160px', height: '100%' }}
      >
        <div className="stat-header-interactive">
          <span className="stat-title-interactive">{title}</span>
          <div className="stat-icon-interactive" style={{ background: 'var(--gradient-primary)' }}>
            {prefix}
          </div>
        </div>
        <h2 className="stat-value-interactive">
          {isLoading ? (
            <Spin />
          ) : (
            data
              ? moneyFormatter({
                  amount: data,
                  currency_code: money_format_settings?.default_currency_code,
                })
              : moneyFormatter({
                  amount: 0,
                  currency_code: money_format_settings?.default_currency_code,
                })
          )}
        </h2>
        <div className="stat-change-interactive positive">
          <span>↗ +12%</span> from last month
        </div>
      </div>
    </Col>
  );
}
