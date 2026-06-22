import './index.css';
import 'anexui/styles';
import ContactModule from './ContactModule';

const mountEl = document.getElementById('root');
if (mountEl) {
  ContactModule.mount(mountEl, {
    businessId: 'dev-business',
    userId: 'dev-user',
    role: 'admin',
    viewContext: 'business',
    auth: { accessToken: 'dev-token', expiresAt: Date.now() + 60_000 },
  });
}
