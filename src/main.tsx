import { hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/tailwind.css';
import './styles/global.css';

const root = document.getElementById('root');
if (!root) throw new Error('Portfolio root element is missing.');
hydrateRoot(root, <App />);
