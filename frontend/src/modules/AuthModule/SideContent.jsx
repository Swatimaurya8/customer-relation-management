import { Space, Layout, Divider, Typography } from 'antd';
import logo from '@/style/images/logo.svg';
import useLanguage from '@/locale/useLanguage';
import { useSelector } from 'react-redux';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function SideContent() {
  const translate = useLanguage();

  return (
    <Content
      style={{
        padding: '150px 30px 30px',
        width: '100%',
        maxWidth: '450px',
        margin: '0 auto',
      }}
      className="sideContent modern-auth-content"
    >
      <div style={{ width: '100%' }} className="auth-content-wrapper">
        <div className="logo-container">
          <img
            src={logo}
            alt="BlueWitcher CRM"
            style={{ margin: '0 0 40px', display: 'block' }}
            height={63}
            width={220}
            className="auth-logo"
          />
        </div>

        <div className="auth-text-content">
          <Title level={1} style={{ 
            fontSize: 36,
            fontWeight: '800',
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #14b8a6, #0f766e)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.5px'
          }}>
            BlueWitcher CRM
          </Title>
          <Text style={{
            fontSize: '18px',
            color: '#525252',
            lineHeight: '1.6',
            display: 'block',
            marginBottom: '32px',
            fontWeight: '500'
          }}>
            Next-generation business management platform with advanced analytics, intelligent automation, and seamless workflow integration.
          </Text>
          
          <div className="feature-highlights">
            <div className="feature-item">
              <span className="feature-icon">🚀</span>
              <span>Smart Automation</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📈</span>
              <span>Real-time Analytics</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔗</span>
              <span>Seamless Integration</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⚡</span>
              <span>Lightning Fast</span>
            </div>
          </div>
        </div>

        <div className="space20"></div>
      </div>
    </Content>
  );
}
