import './style.css';
import { gift } from './gift';

for (const key of ['recipient', 'greeting', 'reward'] as const) {
  document.getElementById(key)!.textContent = gift[key];
}
