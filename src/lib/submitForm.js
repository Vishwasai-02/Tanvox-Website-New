/**
 * Form submission helper.
 * Set VITE_FORM_ENDPOINT in .env to your Google Apps Script web app URL (ends in /exec),
 * then restart the dev server, because Vite only reads .env at startup.
 *
 * Any failure throws, so the form shows an error instead of a false "thanks".
 */
const ENDPOINT = import.meta.env?.VITE_FORM_ENDPOINT;

// Apps Script cannot read multipart uploads, so files are sent as base64 text
function fileToPayload(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      resolve({
        name: file.name,
        type: file.type || 'application/octet-stream',
        data: String(reader.result).split(',')[1],
      });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function submitForm(kind, values) {
  if (!ENDPOINT) {
    throw new Error('VITE_FORM_ENDPOINT is not set. Add it to .env and restart the dev server.');
  }

  const payload = { form: kind };
  for (const [key, value] of Object.entries(values)) {
    payload[key] = typeof File !== 'undefined' && value instanceof File ? await fileToPayload(value) : value ?? '';
  }

  // text/plain keeps this a "simple" request, so the browser does not send a preflight that Apps Script rejects
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Submit failed (${res.status})`);

  // A login page or any other non-JSON reply means the script never stored the data
  let result;
  try {
    result = await res.json();
  } catch {
    throw new Error('The form endpoint did not return JSON. Check the Apps Script deployment access is set to "Anyone".');
  }
  if (!result || result.ok !== true) throw new Error(result?.error || 'Submit failed');
  return { ok: true };
}