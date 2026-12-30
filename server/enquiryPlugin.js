import fs from 'node:fs/promises';
import path from 'node:path';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s()-]{7,20}$/;

function validateEnquiry(payload) {
  const errors = {};
  const type = payload?.type;
  if (type !== 'organization' && type !== 'partner') {
    errors.type = 'Enquiry type must be organization or partner.';
  }

  const email = String(payload?.email || '').trim();
  const phone = String(payload?.phone || '').trim();
  const location = String(payload?.location || '').trim();

  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (!PHONE_RE.test(phone)) errors.phone = 'Please enter a valid phone number.';
  if (location.length < 2) errors.location = 'Please specify a city or location.';

  if (type === 'organization') {
    if (String(payload?.name || '').trim().length < 2) errors.name = 'Full name is required.';
    if (String(payload?.organization || '').trim().length < 2) errors.organization = 'Company or organization name is required.';
    if (!String(payload?.service || '').trim()) errors.service = 'Please select a service.';
    if (!String(payload?.headcount || '').trim()) errors.headcount = 'Approximate headcount is required.';
    if (String(payload?.description || '').trim().length < 10) {
      errors.description = 'Please share a brief description of your food requirement (at least 10 characters).';
    }
  } else if (type === 'partner') {
    if (String(payload?.contactPerson || '').trim().length < 2) errors.contactPerson = 'Contact person name is required.';
    if (String(payload?.businessName || '').trim().length < 2) errors.businessName = 'Business name is required.';
    if (!String(payload?.category || '').trim()) errors.category = 'Please select a business category.';
    if (String(payload?.serviceAreas || '').trim().length < 2) errors.serviceAreas = 'Please specify your service areas.';
    if (String(payload?.description || '').trim().length < 10) {
      errors.description = 'Please provide a brief business description (at least 10 characters).';
    }
  }

  return errors;
}

export async function handleEnquiryRequest(req, res, rootDir) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET') {
    res.statusCode = 200;
    res.end(JSON.stringify({ ok: true, service: 'Mealzo Enquiry Service' }));
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, message: 'Method not allowed.' }));
    return;
  }

  try {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    const payload = raw ? JSON.parse(raw) : {};
    const errors = validateEnquiry(payload);

    if (Object.keys(errors).length > 0) {
      res.statusCode = 400;
      res.end(JSON.stringify({ ok: false, message: 'Please review the highlighted fields.', errors }));
      return;
    }

    const record = {
      id: `MLZ-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      ...payload,
    };

    const dataDir = path.join(rootDir, 'data');
    const dataFile = path.join(dataDir, 'enquiries.json');
    await fs.mkdir(dataDir, { recursive: true });

    let existing = [];
    try {
      const content = await fs.readFile(dataFile, 'utf8');
      existing = JSON.parse(content);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.push(record);
    await fs.writeFile(dataFile, JSON.stringify(existing, null, 2), 'utf8');

    res.statusCode = 201;
    res.end(
      JSON.stringify({
        ok: true,
        referenceId: record.id,
        message:
          payload.type === 'organization'
            ? 'Your corporate dining enquiry has been logged. Our Chennai coordination desk will respond shortly.'
            : 'Your partner registration has been logged. Our vendor onboarding team will reach out for kitchen verification.',
      })
    );
  } catch (err) {
    res.statusCode = 500;
    res.end(
      JSON.stringify({
        ok: false,
        message: 'Unable to process your enquiry right now. Please contact info@mealzofnb.com or call +91 98405 00715.',
        error: err?.message || 'Internal server error',
      })
    );
  }
}

export function mealzoEnquiryVitePlugin(rootDir) {
  const attach = (middlewares) => {
    middlewares.use('/api/enquiries', (req, res) => {
      handleEnquiryRequest(req, res, rootDir);
    });
  };
  return {
    name: 'mealzo-enquiry-api',
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}
