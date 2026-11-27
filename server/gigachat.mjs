import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { request } from 'node:https';
import { rootCertificates } from 'node:tls';

const oauthUrl = 'https://ngw.devices.sberbank.ru:9443/api/v2/oauth';
const chatUrl = 'https://api.giga.chat/v1/chat/completions';
const caCertificate = await readFile(new URL('./certs/russian_trusted_root_ca_pem.crt', import.meta.url), 'utf8');
let accessToken = '';
let expiresAt = 0;
let pendingTokenRequest;

export class GigaChatError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}

function requestJson(urlString, { method = 'GET', headers = {}, body } = {}) {
  const url = new URL(urlString);
  return new Promise((resolve, reject) => {
    const req = request(url, {
      method,
      headers,
      ca: [...rootCertificates, caCertificate],
      timeout: 45_000,
    }, (res) => {
      let responseBody = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => { responseBody += chunk; });
      res.on('end', () => {
        let data;
        try {
          data = responseBody ? JSON.parse(responseBody) : {};
        } catch {
          reject(new GigaChatError('GigaChat вернул некорректный ответ.'));
          return;
        }

        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new GigaChatError(data.message || data.error_description || 'Ошибка GigaChat API.', res.statusCode));
          return;
        }

        resolve(data);
      });
    });

    req.on('timeout', () => req.destroy(new Error('Превышено время ожидания GigaChat.')));
    req.on('error', (error) => reject(new GigaChatError(error.message)));
    if (body) req.write(body);
    req.end();
  });
}

async function getAccessToken() {
  if (accessToken && expiresAt > Date.now() + 60_000) return accessToken;
  if (pendingTokenRequest) return pendingTokenRequest;

  pendingTokenRequest = (async () => {
    const authorizationKey = process.env.GIGACHAT_AUTH_KEY;
    if (!authorizationKey) throw new GigaChatError('На сервере не задан GIGACHAT_AUTH_KEY.', 503);

    const scope = process.env.GIGACHAT_SCOPE || 'GIGACHAT_API_PERS';
    const form = new URLSearchParams({ scope }).toString();
    const result = await requestJson(oauthUrl, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authorizationKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
        'RqUID': randomUUID(),
        'Content-Length': Buffer.byteLength(form),
      },
      body: form,
    });

    accessToken = result.access_token;
    expiresAt = Number(result.expires_at) * 1000 || Date.now() + 25 * 60_000;
    return accessToken;
  })();

  try {
    return await pendingTokenRequest;
  } finally {
    pendingTokenRequest = undefined;
  }
}

export async function createMentorReply(messages, systemPrompt) {
  const token = await getAccessToken();
  const result = await requestJson(chatUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'User-Agent': 'Artefact-Mentor-Demo/1.0',
    },
    body: JSON.stringify({
      model: process.env.GIGACHAT_MODEL || 'GigaChat-3-Ultra',
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
      temperature: 0.35,
      max_tokens: 1200,
    }),
  });

  const content = result.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) {
    throw new GigaChatError('GigaChat не вернул текст ответа.');
  }

  return content.trim();
}
