import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.hostinger.com';
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const CONTACT_TO = process.env.CONTACT_TO || 'deswebgroup@gmail.com';

const rateLimit = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_BODY = 12 * 1024;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2'
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); }
      catch { reject(new Error('INVALID_JSON')); }
    });
    req.on('error', reject);
  });
}

function clean(value, max = 2000) {
  return String(value || '').trim().replace(/[\\u0000-\\u001F\\u007F]/g, '').slice(0, max);
}

function isEmail(value) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) && value.length <= 254;
}

async function handleContact(req, res) {
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const record = rateLimit.get(ip);
  if (record && now - record.start < WINDOW_MS && record.count >= MAX_REQUESTS) {
    return sendJson(res, 429, { ok: false, message: 'Has enviado varias solicitudes. Inténtalo de nuevo en unos minutos.' });
  }
  if (!record || now - record.start >= WINDOW_MS) rateLimit.set(ip, { start: now, count: 1 });
  else record.count += 1;

  let data;
  try { data = await readBody(req); }
  catch (error) {
    return sendJson(res, error.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400, { ok: false, message: 'No pudimos procesar el formulario. Revisa los datos e inténtalo de nuevo.' });
  }

  // Campo trampa para bots: aparentar éxito sin enviar correo.
  if (clean(data.website, 200)) return sendJson(res, 200, { ok: true });
  const name = clean(data.name, 120);
  const company = clean(data.company, 160);
  const email = clean(data.email, 254);
  const phone = clean(data.phone, 40);
  const service = clean(data.service, 120);
  const message = clean(data.message, 4000);
  const source = clean(data.source, 300) || 'Formulario de contacto de Desweb';

  if (name.length < 2 || !isEmail(email) || message.length < 15) {
    return sendJson(res, 422, { ok: false, message: 'Completa tu nombre, un correo válido y una descripción de al menos 15 caracteres.' });
  }
  if (!SMTP_USER || !SMTP_PASS) {
    console.error('Faltan SMTP_USER o SMTP_PASS en las variables de entorno.');
    return sendJson(res, 503, { ok: false, message: 'El formulario no está disponible temporalmente. Escríbenos por WhatsApp o correo.' });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000
  });

  try {
    await transporter.sendMail({
      from: { name: 'Formulario web Desweb', address: SMTP_USER },
      to: CONTACT_TO,
      replyTo: { name, address: email },
      subject: 'Nueva solicitud desde la web de Desweb',
      text: [
        'Nueva solicitud de contacto recibida desde desweb.cloud',
        '',
        'Nombre: ' + name,
        'Empresa: ' + (company || 'No indicada'),
        'Correo: ' + email,
        'Teléfono: ' + (phone || 'No indicado'),
        'Servicio de interés: ' + (service || 'No especificado'),
        'Origen: ' + source,
        '',
        'Mensaje:',
        message
      ].join('\\n'),
      html: `<div style="font-family:Arial,sans-serif;color:#211b2b;max-width:640px">
        <h2 style="color:#7656c9">Nueva solicitud de contacto</h2>
        <p>Se recibió una solicitud desde el sitio web de Desweb.</p>
        <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">
          <tr><td><b>Nombre</b></td><td>${escapeHtml(name)}</td></tr>
          <tr><td><b>Empresa</b></td><td>${escapeHtml(company || 'No indicada')}</td></tr>
          <tr><td><b>Correo</b></td><td>${escapeHtml(email)}</td></tr>
          <tr><td><b>Teléfono</b></td><td>${escapeHtml(phone || 'No indicado')}</td></tr>
          <tr><td><b>Servicio</b></td><td>${escapeHtml(service || 'No especificado')}</td></tr>
          <tr><td><b>Origen</b></td><td>${escapeHtml(source)}</td></tr>
        </table>
        <h3>Mensaje</h3><p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      </div>`
    });
    return sendJson(res, 200, { ok: true, message: 'Tu solicitud fue enviada correctamente. Pronto nos pondremos en contacto contigo.' });
  } catch (error) {
    console.error('Error enviando formulario SMTP:', error.message);
    return sendJson(res, 502, { ok: false, message: 'No fue posible enviar tu solicitud. Inténtalo nuevamente o contáctanos por WhatsApp.' });
  } finally {
    transporter.close();
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
  if (req.method === 'POST' && url.pathname === '/api/contact') return handleContact(req, res);
  if (url.pathname.startsWith('/api/')) return sendJson(res, 404, { ok: false, message: 'Ruta no encontrada.' });
  if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { ok: false, message: 'Método no permitido.' });

  const requested = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
  const safePath = path.normalize(path.join(distDir, requested));
  if (!safePath.startsWith(distDir)) return sendJson(res, 403, { ok: false, message: 'Acceso denegado.' });
  let filePath = safePath;
  try {
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) filePath = path.join(distDir, 'index.html');
    const content = fs.readFileSync(filePath);
    res.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });
    if (req.method === 'HEAD') return res.end();
    res.end(content);
  } catch {
    sendJson(res, 404, { ok: false, message: 'Recurso no encontrado.' });
  }
});

server.listen(PORT, HOST, () => console.log('Desweb web server escuchando en ' + PORT));
