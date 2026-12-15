/**
 * Form submission helper.
 * Set VITE_FORM_ENDPOINT in .env to your Google Apps Script web app URL (ends in /exec).
 * Until it is set, the form only simulates a successful send.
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
    if (import.meta.env?.DEV) {
      // eslint-disable-next-line no-console
      console.info('[form:%s] VITE_FORM_ENDPOINT not set, simulated submit', kind, values);
    }
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true, simulated: true };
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

  const result = await res.json().catch(() => null);
  if (result && result.ok === false) throw new Error(result.error || 'Submit failed');
  return { ok: true };
}