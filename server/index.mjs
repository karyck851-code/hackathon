import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createMentorReply, GigaChatError } from './gigachat.mjs';
import { mentorInstructions } from './mentor-instructions.mjs';

const envPath = new URL('./.env', import.meta.url);

try {
  const envFile = await readFile(envPath, 'utf8');
  for (const line of envFile.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 4100);
const requestLog = new Map();
const maxBodyBytes = 64 * 1024;
const maxMessages = 16;
const maxMessageLength = 4000;

function sendJson(response, status, data) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  });
  response.end(JSON.stringify(data));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', (chunk) => {
      body += chunk;
      if (Buffer.byteLength(body) > maxBodyBytes) {
        reject(new GigaChatError('Запрос слишком большой.', 413));
        request.destroy();
      }
    });
    request.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new GigaChatError('Ожидался JSON-запрос.', 400));
      }
    });
    request.on('error', reject);
  });
}

function isRateLimited(request) {
  const address = request.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowStart = now - 60_000;
  const recentRequests = (requestLog.get(address) || []).filter((timestamp) => timestamp > windowStart);
  if (recentRequests.length >= 12) return true;
  recentRequests.push(now);
  requestLog.set(address, recentRequests);
  return false;
}

const server = createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    response.end();
    return;
  }

  const path = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`).pathname;
  if (request.method === 'GET' && path === '/api/health') {
    sendJson(response, 200, { ok: true, configured: Boolean(process.env.GIGACHAT_AUTH_KEY) });
    return;
  }

  if (request.method !== 'POST' || path !== '/api/chat') {
    sendJson(response, 404, { error: 'Маршрут не найден.' });
    return;
  }

  if (isRateLimited(request)) {
    sendJson(response, 429, { error: 'Слишком много сообщений. Попробуй через минуту.' });
    return;
  }

  try {
    const payload = await readJsonBody(request);
    if (!Array.isArray(payload.messages)) {
      sendJson(response, 400, { error: 'В запросе отсутствует история сообщений.' });
      return;
    }

    const messages = payload.messages
      .filter((item) => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string')
      .slice(-maxMessages)
      .map((item) => ({ role: item.role, content: item.content.trim().slice(0, maxMessageLength) }))
      .filter((item) => item.content.length > 0);

    if (!messages.some((item) => item.role === 'user')) {
      sendJson(response, 400, { error: 'Напиши вопрос, чтобы начать диалог.' });
      return;
    }

    const reply = await createMentorReply(messages, mentorInstructions);
    sendJson(response, 200, { reply });
  } catch (error) {
    const status = error instanceof GigaChatError ? error.status : 500;
    const publicMessage = status === 401 || status === 400
      ? 'GigaChat не принял запрос авторизации. Проверь GIGACHAT_AUTH_KEY и GIGACHAT_SCOPE в server/.env.'
      : status === 402
        ? 'Для этой модели закончились доступные токены.'
        : status === 404
          ? 'Выбранная модель недоступна для этого ключа. Проверь GIGACHAT_MODEL в server/.env.'
        : status === 429
          ? 'GigaChat временно ограничил число запросов. Попробуй немного позже.'
          : status === 503
            ? error.message
            : 'Не удалось получить ответ от GigaChat. Проверь подключение сервера и попробуй ещё раз.';
    console.error(`[mentor] upstream request failed (${status}): ${error.message}`);
    sendJson(response, status, { error: publicMessage });
  }
});

server.listen(port, host, () => {
  console.log(`Mentor API listening on http://${host}:${port}`);
});
