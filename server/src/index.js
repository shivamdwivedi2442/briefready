import { createApp } from './app.js';
import { loadConfig } from './config.js';

const config = loadConfig();
const app = createApp(config);

app.listen(config.port, () => {
  console.log(`BriefReady on http://localhost:${config.port} (AI ${config.apiKey ? 'on' : 'off'})`);
});
