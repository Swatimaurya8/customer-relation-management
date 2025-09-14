import { Button, Result } from 'antd';

import useLanguage from '@/locale/useLanguage';

const About = () => {
  const translate = useLanguage();
  return (
    <Result
      status="info"
      title={'BlueWitcher CRM'}
      subTitle={translate('Advanced business management platform')}
      extra={
        <>
          <p>
            Platform : BlueWitcher CRM Business Management Suite
          </p>
          <p>
            Features : Invoice Management, Payment Processing, Customer Relations, Quote Management
          </p>
          <Button
            type="primary"
            onClick={() => {
              // Contact functionality can be added here
              console.log('Contact BlueWitcher CRM support');
            }}
          >
            {translate('Contact us')}
          </Button>
        </>
      }
    />
  );
};

export default About;
