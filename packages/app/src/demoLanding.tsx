import { useEffect } from 'react';
import {
  createFrontendModule,
  PageBlueprint,
  useAppNavigate,
} from '@backstage/frontend-plugin-api';

function DemoLandingRedirect() {
  const navigate = useAppNavigate();
  useEffect(() => {
    navigate('/template-pulse', { replace: true });
  }, [navigate]);
  return null;
}

export const demoLanding = createFrontendModule({
  pluginId: 'app',
  extensions: [
    PageBlueprint.make({
      name: 'demo-landing',
      params: {
        path: '/',
        noHeader: true,
        loader: async () => <DemoLandingRedirect />,
      },
    }),
  ],
});
