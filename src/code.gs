/**
 * Tanvox Technologies: saves website form submissions into Google Sheets.
 *
 *   home-enquiry       ->  "Enquiries" sheet
 *   partner            ->  "Collaboration" sheet
 *   career-application ->  "Career" sheet
 *   start-project      ->  "Projects" sheet
 *   anything else      ->  a sheet named after the form (e.g. "Contact"), created automatically
 *
 * Uploaded files (CV, project document) are saved in a Drive folder; the sheet stores the link.
 */

const SPREADSHEET_ID = '1zo3jrSkVzhM37k82HP0Xv-sOZ94ISri2mHE6nxLZr6U';
const UPLOAD_FOLDER_NAME = 'Tanvox Uploads';
const TIMEZONE = 'Asia/Kolkata';
const NOTIFY_EMAIL = ''; // optional: put an email here to get a mail for every submission

// [column heading, field name sent by the website]
const FORMS = {
  'home-enquiry': {
    sheet: 'Enquiries',
    columns: [
      ['Interested in', 'interests'],
      ['Name', 'name'],
      ['Email', 'email'],
      ['Company', 'company'],
      ['Project', 'project'],
    ],
  },
  'partner': {
    sheet: 'Collaboration',
    columns: [
      ['Company', 'company'],
      ['Name', 'name'],
      ['Email', 'email'],
      ['Partnership type', 'type'],
      ['Message', 'message'],
      ['Consent', 'consent'],
    ],
  },
  'career-application': {
    sheet: 'Career',
    columns: [
      ['Name', 'name'],
      ['Email', 'email'],
      ['Phone', 'phone'],
      ['Role', 'role'],
      ['Experience', 'experience'],
      ['Link', 'link'],
      ['CV', 'cv'],
      ['Consent', 'consent'],
    ],
  },
  'start-project': {
    sheet: 'Projects',
    columns: [
      ['Name', 'name'],
      ['Email', 'email'],
      ['Phone', 'phone'],
      ['Company', 'company'],
      ['Role', 'role'],
      ['Service', 'service'],
      ['Project type', 'projectType'],
      ['Industry', 'industry'],
      ['Description', 'description'],
      ['Attachment', 'attachment'],
      ['Platforms', 'platforms'],
      ['Existing system', 'existing'],
      ['Integrations', 'integrations'],
      ['Timeline', 'timeline'],
      ['Budget', 'budget'],
      ['Contact method', 'contactMethod'],
      ['Best time', 'bestTime'],
      ['Consent', 'consent'],
    ],
  },
};

const FILE_FIELDS = ['cv', 'attachment'];

/** Website posts arrive here. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);

    const data = JSON.parse(e.postData.contents);
    if (data.website_url) return respond({ ok: true }); // honeypot: bots fill this in

    const kind = String(data.form || 'contact');
    const config = FORMS[kind] || { sheet: capitalise(kind), columns: [] };

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = getSheet(ss, config.sheet);

    // Save uploaded files to Drive and keep the link
    FILE_FIELDS.forEach(function (key) {
      if (data[key] && typeof data[key] === 'object' && data[key].data) {
        data[key] = saveFile(data[key], kind);
      }
    });

    // Columns the website sent that are not in the list above are added automatically
    const known = config.columns.map(function (c) { return c[1]; });
    const extra = Object.keys(data).filter(function (k) {
      return k !== 'form' && k !== 'website_url' && known.indexOf(k) === -1;
    });
    const columns = config.columns.concat(extra.map(function (k) { return [k, k]; }));

    const headers = ['Submitted at'].concat(columns.map(function (c) { return c[0]; }));
    ensureHeaders(sheet, headers);

    const row = [Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss')].concat(
      columns.map(function (c) { return clean(data[c[1]]); })
    );
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'New ' + config.sheet + ' submission',
        headers.map(function (h, i) { return h + ': ' + row[i]; }).join('\n')
      );
    }

    return respond({ ok: true });
  } catch (err) {
    return respond({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the web app URL in a browser shows this, so you can check the deployment works. */
function doGet() {
  return respond({ ok: true, message: 'Tanvox form endpoint is running' });
}

/* ---------- helpers ---------- */

function respond(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function capitalise(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// Finds the sheet by name (ignoring capital letters) or creates it
function getSheet(ss, name) {
  const wanted = name.toLowerCase();
  const sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getName().toLowerCase() === wanted) return sheets[i];
  }
  return ss.insertSheet(name);
}

// Writes the heading row on a new sheet, and adds headings for any new columns
function ensureHeaders(sheet, headers) {
  const lastCol = sheet.getLastColumn();
  if (sheet.getLastRow() === 0 || lastCol === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    return;
  }
  const existing = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  if (headers.length > existing.length) {
    sheet.getRange(1, existing.length + 1, 1, headers.length - existing.length)
      .setValues([headers.slice(existing.length)])
      .setFontWeight('bold');
  }
}

// Turns values into plain text and stops "=formula" text from being run by the sheet
function clean(v) {
  if (v === true) return 'Yes';
  if (v === false || v === undefined || v === null) return '';
  var s = String(v);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function saveFile(file, kind) {
  const folders = DriveApp.getFoldersByName(UPLOAD_FOLDER_NAME);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(UPLOAD_FOLDER_NAME);
  const stamp = Utilities.formatDate(new Date(), TIMEZONE, 'yyyyMMdd-HHmmss');
  const blob = Utilities.newBlob(
    Utilities.base64Decode(file.data),
    file.type || 'application/octet-stream',
    stamp + '-' + kind + '-' + file.name
  );
  return folder.createFile(blob).getUrl();
}

/** Run this once from the editor to give the script permission (Sheets, Drive, Mail). */
function authorize() {
  SpreadsheetApp.openById(SPREADSHEET_ID).getName();
  DriveApp.getRootFolder();
  if (NOTIFY_EMAIL) MailApp.getRemainingDailyQuota();
}

/** Test from the editor: adds one fake row to each sheet. */
function testAll() {
  const samples = {
    'home-enquiry': { name: 'Test User', email: 'test@example.com', company: 'Test Co', project: 'Test', interests: 'Web app, AI & Automation' },
    'partner': { company: 'Test Co', name: 'Test User', email: 'test@example.com', type: 'Technology', message: 'Hello', consent: true },
    'career-application': { name: 'Test User', email: 'test@example.com', phone: '9999999999', role: 'General application', experience: '2', link: 'https://example.com', consent: true },
    'start-project': { name: 'Test User', email: 'test@example.com', phone: '9999999999', service: 'Not sure', projectType: 'New product', description: 'Test', timeline: 'Not sure yet', budget: 'Not sure yet', consent: true },
  };
  Object.keys(samples).forEach(function (kind) {
    const out = doPost({ postData: { contents: JSON.stringify(Object.assign({ form: kind }, samples[kind])) } });
    Logger.log(kind + ': ' + out.getContent());
  });
}