/**
 * The Loan Connection — Home Equity landing page
 * Google Apps Script Web App: appends submitted enquiries to a Google Sheet.
 *
 * SETUP (once)
 * ------------
 * 1. Open the target Google Sheet → Extensions → Apps Script.
 * 2. Paste this file over Code.gs and Save.
 * 3. Project Settings → Script Properties → add:
 *       SHARED_SECRET = <any long random string>
 *    Use the same value for SHEETS_SHARED_SECRET in the site's .env.local.
 * 4. Deploy → New deployment → type "Web app":
 *       Execute as:      Me
 *       Who has access:  Anyone
 *    "Anyone" is required — the site's server calls this anonymously. The
 *    SHARED_SECRET below is what actually protects it, which is why step 3 is
 *    not optional.
 * 5. Copy the /exec URL into SHEETS_WEBAPP_URL in .env.local.
 *
 * After ANY edit you must Deploy → Manage deployments → Edit → Version: New
 * version. Saving alone does not update the live /exec URL — this is the most
 * common reason a change appears to do nothing.
 */

var SHEET_NAME = "Leads";

var COLUMNS = [
  "Submitted At",
  "Name",
  "Phone",
  "Email",
  "Property Type",
  "Estimated Property Value",
  "Outstanding Loan",
  "CPF Used (with Accrued Interest)",
  "Indicative Equity",
  "Lead Source",
  // New columns go at the end, so rows already in the sheet stay lined up.
  "Ad Campaign",
];

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json({ ok: false, error: "Empty request body." });
    }

    var body = JSON.parse(e.postData.contents);

    var expected = PropertiesService.getScriptProperties().getProperty("SHARED_SECRET");
    if (!expected) {
      return json({ ok: false, error: "SHARED_SECRET script property is not set." });
    }
    if (body.secret !== expected) {
      return json({ ok: false, error: "Unauthorised." });
    }

    var lead = body.lead;
    if (!lead || !lead.name) {
      return json({ ok: false, error: "Missing lead payload." });
    }

    appendRow(lead);
    return json({ ok: true });
  } catch (err) {
    // Apps Script answers 200 even when the script throws, so the caller cannot
    // rely on status alone. Report the failure in the body instead.
    return json({ ok: false, error: String(err) });
  }
}

/** Lets you confirm the deployment is live by opening the /exec URL in a browser. */
function doGet() {
  return json({ ok: true, status: "TLC equity lead endpoint is live." });
}

function appendRow(lead) {
  // Two submissions arriving together would otherwise both read the same last
  // row and one would overwrite the other.
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);

  try {
    var sheet = getSheet();

    sheet.appendRow([
      lead.submittedAt || new Date().toISOString(),
      lead.name || "",
      // Leading apostrophe keeps "+6591234567" as text; Sheets would otherwise
      // read the + as a formula and show 6591234567.
      lead.phone ? "'" + lead.phone : "",
      lead.email || "",
      lead["Property Type"] || "",
      lead["Estimated Property Value"] || "",
      lead["Outstanding Loan"] || "",
      lead["CPF Used (with Accrued Interest)"] || "",
      lead["Indicative Equity"] || "",
      lead.leadSource || "",
      lead["Ad Campaign"] || "",
    ]);
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    var header = sheet.getRange(1, 1, 1, COLUMNS.length);
    header.setFontWeight("bold");
    header.setBackground("#052D4A");
    header.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 180);
    sheet.setColumnWidth(2, 160);
  } else if (sheet.getLastColumn() < COLUMNS.length) {
    // A sheet created before a column was added: label the new one.
    sheet.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]);
  }

  return sheet;
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
