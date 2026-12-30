import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';

import Layout from '../components/Layout';
import '../styles/tailwind.css';
import '../styles/globals.scss';

const MyApp = ({ Component, pageProps }: AppProps) => {
  const { asPath } = useRouter();
  const pagePath = asPath.split(/[?#]/, 1)[0];

  return (
    <Layout>
      <div key={pagePath} className="pageTransition">
        <Component {...pageProps} />
      </div>
    </Layout>
  );
};

export default MyApp;
