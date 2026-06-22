import './index.css';
import InventoryModule from './InventoryModule';

const mountEl = document.getElementById('root');
if (mountEl) {
  InventoryModule.mount(mountEl, {
    businessId: 'dev-business',
    userId: 'dev-user',
    role: 'admin',
    viewContext: 'business',
    auth: { accessToken: 'dev-token', expiresAt: Date.now() + 60_000 },
  });
}
