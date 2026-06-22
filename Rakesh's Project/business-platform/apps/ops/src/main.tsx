import './index.css';
import OpsModule from './OpsModule';

const mountEl = document.getElementById('root');
if (mountEl) {
  OpsModule.mount(mountEl, {
    businessId: 'dev-business',
    userId: 'dev-user',
    role: 'staff',
    viewContext: 'business',
    auth: { accessToken: 'dev-token', expiresAt: Date.now() + 60_000 },
  });
}
