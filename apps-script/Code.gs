/**
 * The Milk Village: website forms to Google Sheet.
 * Each form gets its own tab: meeting, omugwo, market-mums, market-business.
 * Paste this into Extensions > Apps Script in your Google Sheet, then deploy as a web app.
 */
const COLUMNS = {
  'meeting':         ['name','whatsapp','stage','want','source','sister','consent'],
  'omugwo':          ['name','whatsapp','area','role','svc','duration','consent'],
  'market-mums':     ['name','whatsapp','area','need','consent'],
  'market-business': ['business','name','whatsapp','category','area','consent']
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const form = COLUMNS[d.form] ? d.form : 'other';
    const cols = COLUMNS[form] || Object.keys(d).filter(k => k !== 'form');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(form);
    if (!sh) {
      sh = ss.insertSheet(form);
      sh.appendRow(['submitted at'].concat(cols));
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, cols.length + 1).setFontWeight('bold');
    }
    // keep phone numbers as text so the leading 0 stays
    const row = [new Date()].concat(cols.map(c => d[c] ? "'" + String(d[c]).slice(0, 500) : ''));
    sh.appendRow(row);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('The Milk Village form receiver is running.');
}
