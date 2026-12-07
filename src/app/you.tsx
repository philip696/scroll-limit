import { useContext } from 'react';
import { AppRouteContext } from '../navigation';
import { YouScreen } from '../screens/YouScreen';

export default function YouRoute() {
  const app = useContext(AppRouteContext);
  if (!app) return null;
  return <YouScreen settings={app.settings} onChange={app.onChange} onRestartFeed={app.onRestart} />;
}
