// BuildMate guide engine: works fully offline (no keys). Handles English, Telugu script and "Tenglish".
const GLOSSARY = {
  api: { name: 'API', k: ['api', 'apis', 'ఏపీఐ', 'ఎపిఐ', 'endpoint', 'rest'],
    en: 'An API is a doorway that lets one program ask another program for data or work. Example: your app asks a weather API "what is the temperature in Hyderabad?" and gets an answer back.',
    te: 'API అంటే ఒక యాప్ ఇంకో యాప్‌ని డేటా లేదా పని అడగడానికి ఉపయోగించే దారి. ఉదాహరణకు మీ యాప్ వెదర్ API ని "హైదరాబాద్ ఉష్ణోగ్రత ఎంత?" అని అడుగుతుంది.',
    learn: ['MDN: Fetch API https://developer.mozilla.org/docs/Web/API/Fetch_API', 'Postman Learning Center https://learning.postman.com'] },
  mcp: { name: 'MCP', k: ['mcp', 'ఎంసీపీ', 'model context protocol'],
    en: 'MCP (Model Context Protocol) is a standard way to plug tools and data (calendar, files, databases) into an AI assistant, like a USB port for AI. You run an MCP server that exposes tools, and the AI client calls them.',
    te: 'MCP అంటే AI అసిస్టెంట్‌కి టూల్స్, డేటా (క్యాలెండర్, ఫైల్స్, డేటాబేస్) కనెక్ట్ చేసే ఒక స్టాండర్డ్. AI కోసం USB పోర్ట్ లాంటిది.',
    learn: ['MCP intro https://modelcontextprotocol.io/introduction'] },
  cloud: { name: 'Cloud', k: ['cloud', 'deploy', 'hosting', 'aws', 'azure', 'gcp', 'క్లౌడ్', 'host'],
    en: 'Cloud means renting someone else\'s computers over the internet. You upload your app there so anyone can open it with a link, without keeping your laptop on.',
    te: 'క్లౌడ్ అంటే ఇంటర్నెట్ ద్వారా వేరే వాళ్ళ కంప్యూటర్లను అద్దెకు తీసుకోవడం. మీ యాప్‌ను అక్కడ పెడితే లింక్‌తో ఎవరైనా ఓపెన్ చేయొచ్చు.',
    learn: ['Render free tier https://render.com/docs', 'Vercel docs https://vercel.com/docs'] },
  docker: { name: 'Docker', k: ['docker', 'container', 'డాకర్'],
    en: 'Docker packs your app and everything it needs into one box (a container) so it runs the same on every computer. "docker compose up" starts it with one command.',
    te: 'Docker మీ యాప్‌ని, దానికి కావాల్సినవన్నీ ఒక బాక్స్‌లో పెడుతుంది, అందువల్ల ప్రతి కంప్యూటర్‌లో ఒకేలా నడుస్తుంది.',
    learn: ['Docker get started https://docs.docker.com/get-started/'] },
  github: { name: 'GitHub', k: ['github', 'git', 'repo', 'గిట్హబ్'],
    en: 'Git saves versions of your code; GitHub stores that code online so you can share it, collaborate and show it in your portfolio.',
    te: 'Git మీ కోడ్ వెర్షన్లను సేవ్ చేస్తుంది; GitHub ఆ కోడ్‌ని ఆన్‌లైన్‌లో దాచి షేర్ చేయడానికి సహాయపడుతుంది.',
    learn: ['GitHub Skills https://skills.github.com'] },
  llm: { name: 'LLM / AI model', k: ['llm', 'gpt', 'claude', 'model', 'ai model', 'chatbot', 'ఎల్ఎల్ఎం'],
    en: 'An LLM is an AI model trained on lots of text that can read and write language. You call it through an API by sending a prompt and getting text back.',
    te: 'LLM అంటే చాలా టెక్స్ట్‌తో ట్రైన్ అయిన AI మోడల్. API ద్వారా ప్రాంప్ట్ పంపితే టెక్స్ట్ తిరిగి ఇస్తుంది.',
    learn: ['Anthropic docs https://docs.anthropic.com'] },
  database: { name: 'Database', k: ['database', 'db', 'sql', 'mongodb', 'store data', 'డేటాబేస్'],
    en: 'A database is an organised place where your app stores data permanently, like users, clinics or notes. SQLite is the easiest one to start with.',
    te: 'డేటాబేస్ అంటే మీ యాప్ డేటాను (యూజర్లు, క్లినిక్‌లు, నోట్స్) శాశ్వతంగా దాచుకునే చోటు. SQLite ప్రారంభానికి సులభం.',
    learn: ['SQLite tutorial https://www.sqlitetutorial.net'] },
  frontend: { name: 'Frontend / Backend', k: ['frontend', 'backend', 'front end', 'back end', 'ఫ్రంట్ఎండ్', 'బ్యాకెండ్'],
    en: 'Frontend is what the user sees and taps (screens, buttons). Backend is the hidden part that handles logic, data and API keys.',
    te: 'ఫ్రంట్ఎండ్ అంటే యూజర్‌కి కనిపించేది (స్క్రీన్లు, బటన్లు). బ్యాకెండ్ అంటే కనిపించకుండా లాజిక్, డేటా, కీలను చూసుకునేది.',
    learn: ['freeCodeCamp https://www.freecodecamp.org'] },
};

const PLANS = {
  voice: { title: 'Voice assistant', steps: [
    ['Learn the basics', 'HTML + JavaScript fundamentals', 'Build a page with one button that shows an alert', 'https://developer.mozilla.org/docs/Learn'],
    ['Add speech input', 'Web Speech API (SpeechRecognition)', 'Capture what the user says and show it as text', 'https://developer.mozilla.org/docs/Web/API/Web_Speech_API'],
    ['Add a data source', 'A public API or a JSON file', 'Return real results (e.g. a list of clinics) for a query', 'https://developer.mozilla.org/docs/Web/API/Fetch_API'],
    ['Add voice reply', 'speechSynthesis', 'Read the answer aloud and ask "can you repeat?" when unsure', 'https://developer.mozilla.org/docs/Web/API/SpeechSynthesis'],
    ['Make it smarter', 'An LLM API (optional)', 'Send the transcript to the model for better understanding', 'https://docs.anthropic.com'],
    ['Ship it', 'GitHub + Docker + a free cloud host', 'Push code, add docker-compose.yml, deploy', 'https://docs.docker.com/get-started/'] ] },
  web: { title: 'Web app', steps: [
    ['Plan the screens', 'Paper sketch or Figma', 'List 3 screens and what each does', 'https://www.figma.com/resources/learn-design/'],
    ['Build the frontend', 'HTML, CSS, JavaScript', 'Create the main screen with static data', 'https://developer.mozilla.org/docs/Learn'],
    ['Build a backend', 'Node.js + Express', 'Create one /api route returning JSON', 'https://expressjs.com'],
    ['Store data', 'SQLite or MongoDB', 'Save and read items', 'https://www.sqlitetutorial.net'],
    ['Connect an external API', 'fetch + an API key kept on the server', 'Show live data in your app', 'https://developer.mozilla.org/docs/Web/API/Fetch_API'],
    ['Deploy', 'GitHub + Render or Vercel', 'Get a public link', 'https://render.com/docs'] ] },
  ai: { title: 'AI / chatbot project', steps: [
    ['Understand LLMs', 'Prompting basics', 'Write 5 prompts and compare outputs', 'https://docs.anthropic.com'],
    ['Call a model', 'LLM API from a small script', 'Send a prompt and print the reply', 'https://docs.anthropic.com'],
    ['Give it tools', 'MCP server or function calling', 'Let the AI call one tool (e.g. search notes)', 'https://modelcontextprotocol.io/introduction'],
    ['Add a simple UI', 'HTML page or Streamlit', 'Chat box with history', 'https://streamlit.io'],
    ['Check quality', 'A list of 20 test questions', 'Track how many get a useful answer', 'https://developer.mozilla.org/docs/Learn'],
    ['Ship it', 'Docker + GitHub + cloud', 'Share a link with 5 friends', 'https://docs.docker.com/get-started/'] ] },
  mobile: { title: 'Mobile app', steps: [
    ['Pick a path', 'React Native (Expo) or Flutter', 'Run the hello-world app on your phone', 'https://docs.expo.dev'],
    ['Build screens', 'Components + navigation', 'Two screens connected by a button', 'https://reactnative.dev/docs/getting-started'],
    ['Connect an API', 'fetch / axios', 'Show live data in a list', 'https://reactnative.dev/docs/network'],
    ['Store data', 'AsyncStorage or Firebase', 'Keep user data after restart', 'https://firebase.google.com/docs'],
    ['Test and share', 'Expo Go or APK build', 'Let 3 users try it', 'https://docs.expo.dev'] ] },
};
const DOMAIN_KEYS = { voice: ['voice', 'speech', 'assistant', 'వాయిస్', 'అసిస్టెంట్', 'speak'], ai: ['ai', 'chatbot', 'llm', 'gpt', 'agent', 'ఏఐ'],
  mobile: ['mobile', 'android', 'ios', 'flutter', 'మొబైల్'], web: ['web', 'website', 'app', 'site', 'వెబ్', 'యాప్'] };
const TRENDS = ['AI agents that use tools to finish tasks', 'MCP, a growing standard for connecting tools to AI', 'Voice AI and speech models for Indian languages', 'Small models that run on a laptop or phone'];

const T = {
  en: { repeat: 'I could not understand that clearly. Could you say it again, a bit slower?', ask: 'Tell me your idea in one sentence. What should it do, and who is it for?',
    plan: 'Here is a starter plan for your idea. Follow it one step at a time, and ask me about any step.', trends: 'Topics worth following in tech right now (general, not live news):',
    next: 'Want me to explain any word here, or go deeper on step one?' },
  te: { repeat: 'సరిగ్గా అర్థం కాలేదు. కొంచెం నెమ్మదిగా మళ్లీ చెప్పగలరా?', ask: 'మీ ఐడియాను ఒక వాక్యంలో చెప్పండి. అది ఏం చేయాలి, ఎవరి కోసం?',
    plan: 'మీ ఐడియా కోసం ఒక ప్రారంభ ప్లాన్ ఇది. ఒక్కో స్టెప్ చేస్తూ వెళ్లండి, ఏ స్టెప్ గురించైనా అడగండి.', trends: 'ప్రస్తుతం టెక్‌లో తెలుసుకోవాల్సిన అంశాలు (సాధారణం, లైవ్ వార్తలు కాదు):',
    next: 'ఏదైనా పదం వివరించాలా, లేదా మొదటి స్టెప్ గురించి లోతుగా చెప్పాలా?' },
};

const norm = (s) => String(s || '').toLowerCase().replace(/[.,?!]/g, ' ');
const hit = (text, keys) => keys.some((k) => text.includes(k));

function findTerms(text) { return Object.entries(GLOSSARY).filter(([, g]) => hit(text, g.k)).map(([id]) => id); }

function detectDomain(text) {
  for (const d of ['voice', 'ai', 'mobile', 'web']) if (hit(text, DOMAIN_KEYS[d])) return d;
  return null;
}

// Returns { reply, plan, terms, clarify, suggestions }. clarify=true means we need the student to repeat or add detail.
function respond(message, lang = 'en') {
  const L = T[lang] || T.en;
  const text = norm(message);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const out = { reply: '', plan: null, terms: [], clarify: false, suggestions: ['What is an API?', 'What is MCP?', 'I want to build a voice assistant for finding clinics'] };
  if (words.length < 2) { out.clarify = true; out.reply = L.repeat; return out; }

  const asksMeaning = hit(text, ['what is', 'what are', 'meaning', 'explain', 'అంటే', 'ఏంటి', 'ఏమిటి', 'enti', 'ante', 'cheppu']);
  const terms = findTerms(text);
  const wantsBuild = hit(text, ['build', 'make', 'create', 'idea', 'want to', 'how can i', 'how to', 'చేయ', 'కట్టా', 'నిర్మ', 'cheyali', 'cheyyali']);

  if (hit(text, ['trend', 'latest', 'news', 'new in ai', 'ట్రెండ్'])) {
    out.reply = L.trends + ' ' + TRENDS.join('; ') + '.';
    return out;
  }
  if (terms.length && (asksMeaning || !wantsBuild || terms.length === 1 && !detectDomain(text))) {
    out.terms = terms.map((id) => ({ id, name: GLOSSARY[id].name, text: GLOSSARY[id][lang] || GLOSSARY[id].en, learn: GLOSSARY[id].learn }));
    out.reply = out.terms.map((t) => `${t.name}: ${t.text}`).join(' ');
    out.suggestions = ['How do I connect it to my app?', 'Give me a project plan', 'Where can I learn this?'];
    return out;
  }
  const domain = detectDomain(text);
  if (wantsBuild && (domain || words.length >= 5)) {
    const p = PLANS[domain || 'web'];
    out.plan = { title: p.title, steps: p.steps.map(([step, tool, task, link], i) => ({ n: i + 1, step, tool, task, link })) };
    out.terms = terms.map((id) => ({ id, name: GLOSSARY[id].name, text: GLOSSARY[id][lang] || GLOSSARY[id].en }));
    out.reply = L.plan + ' ' + L.next;
    return out;
  }
  out.clarify = true; out.reply = L.ask;
  return out;
}
module.exports = { respond, GLOSSARY };
