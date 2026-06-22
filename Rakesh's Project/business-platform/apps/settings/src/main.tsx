import './index.css';
import SettingsModule from './SettingsModule';

const mountEl = document.getElementById('root');
if (mountEl) {
  SettingsModule.mount(mountEl, {
    businessId: 'dev-business',
    userId: 'dev-user',
    role: 'owner',
    viewContext: 'business',
    auth: { accessToken: 'dev-token', expiresAt: Date.now() + 60_000 },
  });
}
