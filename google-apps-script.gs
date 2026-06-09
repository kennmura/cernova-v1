/**
 * Cernova Waitlist — Google Apps Script
 * ======================================
 * Optional legacy export path. The site now posts waitlist signups to the
 * Node backend at /api/waitlist. Use this only if you later want to mirror
 * those signups into a Google Sheet.
 *
 * SETUP
 * -----
 * 1. Go to https://sheets.google.com and create a new blank spreadsheet.
 *    Name it e.g. "Cernova Waitlist".
 * 2. In that sheet: Extensions ▸ Apps Script. Delete any starter code.
 * 3. Paste THIS entire file in, then click Save (disk icon).
 * 4. Click Deploy ▸ New deployment.
 *      - Click the gear ▸ select "Web app".
 *      - Description: "Cernova waitlist"
 *      - Execute as: Me
 *      - Who has access: Anyone
 *      - Click Deploy, authorize when prompted (it's your own script).
 * 5. Copy the "Web app URL" it gives you (ends in /exec) and call it from a
 *    future backend export job or admin workflow.
 *
 * The sheet gets a header row automatically on the first signup.
 */

var SHEET_NAME = 'Waitlist';
var HEADERS = ['#', 'Name', 'Email', 'Account Type', 'School / Company', 'Career Interest', 'Joined'];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000); // serialize writes so the row numbers and dedup stay correct
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var name = (data.name || '').toString().trim();
    var email = (data.email || '').toString().trim();
    if (!name || !email) {
      return jsonOut_({ ok: false, error: 'Name and email are required' });
    }

    var sheet = getSheet_();

    // Duplicate check on the Email column (column 3)
    var last = sheet.getLastRow();
    if (last > 1) {
      var emails = sheet.getRange(2, 3, last - 1, 1).getValues();
      var lower = email.toLowerCase();
      for (var i = 0; i < emails.length; i++) {
        if ((emails[i][0] || '').toString().trim().toLowerCase() === lower) {
          return jsonOut_({ ok: false, error: 'duplicate' });
        }
      }
    }

    // Running number = number of existing data rows + 1.
    // (Row 1 is the header, so existing data rows = lastRow - 1.)
    var runningNumber = sheet.getLastRow(); // = (lastRow - 1) + 1
    sheet.appendRow([
      runningNumber,
      name,
      email,
      data.type === 'professional' ? 'Professional' : 'Student',
      (data.org || '').toString().trim(),
      (data.interest || '').toString().trim(),
      new Date()
    ]);

    return jsonOut_({ ok: true, count: sheet.getLastRow() - 1 });
  } catch (err) {
    return jsonOut_({ ok: false, error: 'server error' });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the /exec URL in a browser to confirm it's live.
function doGet() {
  return jsonOut_({ ok: true, service: 'Cernova waitlist' });
}
