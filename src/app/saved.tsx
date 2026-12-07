import { useContext } from 'react';
import { AppRouteContext } from '../navigation';
import { SavedScreen } from '../screens/SavedScreen';

export default function SavedRoute() {
  const app = useContext(AppRouteContext);
  if (!app) return null;
  return <SavedScreen library={app.settings.library} onRemove={app.onRemove} />;
}
