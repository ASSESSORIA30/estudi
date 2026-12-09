// Vercel Node.js Function: public form -> signed CRM lead intake. No secrets reach browsers.
const { createHash, createHmac } = require('node:crypto');

const SERVICES = Object.freeze({
  'canvis-us': "Canvi d'ús de local a habitatge",
  reformes: 'Reformes i ampliacions',
  certificats: "Cèdules d'habitabilitat i certificats energètics",
  ite: "Inspeccions tècniques d'edificis (ITE)",
  externalitzacio: "Suport extern a despatxos d'arquitectura",
  renders: 'Renders 3D i visualització arquitectònica'
});
const validMessage = (v) => typeof v === 'string' && v.trim().length > 0 && v.trim().length <= 2000 && !/[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f]/.test(v);
const validLine = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max && !/[\x00-\x1f]/.test(v);
const reply = (res, status, value) => res.status(status).setHeader('Cache-Control', 'no-store').json(value);

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.setHeader('Allow', 'POST').status(405).end();
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) return reply(res, 415, {error:'content_type'});
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (!origin || !host) return reply(res, 403, {error:'origin'});
  try { if (new URL(origin).host !== String(host).split(',')[0].trim()) return reply(res, 403, {error:'origin'}); } catch { return reply(res, 403, {error:'origin'}); }
  const b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  if (!b || typeof b !== 'object' || Array.isArray(b) || JSON.stringify(b).length > 8000) return reply(res, 400, {error:'invalid'});
  // Honeypot and elapsed time discourage bots; final rate limits are persistent on CRM.
  if (b.website || !Number.isFinite(b.startedAt) || Date.now() - b.startedAt < 2500 || Date.now() - b.startedAt > 6 * 60 * 60 * 1000) return reply(res, 400, {error:'invalid'});
  if (b.consent !== true || !validLine(b.name, 120) || !validLine(b.email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) ||
    !validMessage(b.message) || !Object.hasOwn(SERVICES, b.service) ||
    (b.city && !validLine(b.city, 120)) || (b.phone && (!validLine(b.phone, 40) || b.phone.replace(/\D/g,'').length < 9)) ||
    !['ca','es'].includes(b.lang) || !/^[0-9a-f-]{36}$/.test(b.requestId || '')) return reply(res, 422, {error:'validation'});
  const url = process.env.CRM_LEAD_URL;
  const secret = process.env.CRM_LEAD_SECRET;
  if (process.env.CRM_LEADS_ENABLED !== 'true' || !url || !secret || secret.length < 32) return reply(res, 503, {error:'unavailable'});
  if (url !== 'https://crm.modulardom.com/api/web/leads') return reply(res, 503, {error:'configuration'});
  const now = new Date();
  const reference = 'W' + now.toISOString().slice(2,10).replace(/-/g,'') + '-' + b.requestId.replace(/-/g,'').slice(0,4).toUpperCase();
  const notes = "[L'ESTUDI · ARQUITECTURA]\\nServei: " + SERVICES[b.service] +
    "\\nCodi de servei: " + b.service + "\\nPetició: " + b.message.trim();
  const lead = {
    reference, capturedAt:now.toISOString(), source:'web', kind:'info',
    page:'/arquitectura?servei='+b.service,
    client: { kind: 'persona',display_name:b.name.trim(),email:b.email.trim().toLowerCase(),phone:b.phone?.trim() || null,locale:b.lang,city:b.city?.trim() || null},
    project:{municipality:b.city?.trim()||null,plot_address:null,surface_m2:null},
    configurator:null, notes
  };
  const idempotency = createHash('sha256').update('estudi|'+b.requestId).digest('hex');
  const raw = JSON.stringify(lead);
  const ts = String(Math.floor(Date.now()/1000));
  const signature = createHmac('sha256', secret).update(ts+'.'+raw).digest('hex');
  try {
    const result = await fetch(url, {
      method:'POST', redirect:'error',
      headers:{'Content-Type':'application/json','Idempotency-Key':idempotency,'X-ModularDom-Timestamp':ts,'X-ModularDom-Signature':signature},
      body:raw, signal:AbortSignal.timeout(9000)
    });
    if (result.status === 429) return reply(res, 429, {error:'rate'});
    if (!result.ok) return reply(res, 502, {error:'delivery'});
    return reply(res, 200, {delivered:true,reference});
  } catch { return reply(res, 502, {error:'delivery'}); }
};
