// Google Apps Script: guarda as confirmações numa folha Google.
// A folha precisa de uma aba chamada "Confirmacoes" com a linha 1: id | at | name | adults | kids | token
var SHEET = 'Confirmacoes';

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(['id', 'at', 'name', 'adults', 'kids', 'token']);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var rows = sheet_().getDataRange().getValues();
  var out = [];
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[0]) continue;
    var kids = String(r[4] || '').split(',').filter(function (x) { return x !== ''; }).map(Number);
    out.push({ id: String(r[0]), at: r[1], name: String(r[2]), adults: Number(r[3]), kids: kids });
  }
  return json_({ ok: true, families: out });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var b = JSON.parse(e.postData.contents);
    var sh = sheet_();
    if (b.action === 'add') {
      var name = String(b.name || '').trim().slice(0, 40);
      var adults = Math.max(1, Math.min(10, Number(b.adults) || 1));
      var kids = (Array.isArray(b.kids) ? b.kids : []).slice(0, 10).map(function (a) {
        return Math.max(0, Math.min(17, Number(a) || 0));
      });
      var token = String(b.token || '').slice(0, 60);
      if (!name || !token) return json_({ ok: false });
      if (sh.getLastRow() > 300) return json_({ ok: false, error: 'full' });
      var id = Utilities.getUuid().slice(0, 8);
      sh.appendRow([id, Date.now(), name, adults, kids.join(','), token]);
      return json_({ ok: true, id: id });
    }
    if (b.action === 'delete') {
      var data = sh.getDataRange().getValues();
      for (var i = 1; i < data.length; i++) {
        if (String(data[i][0]) === String(b.id) && String(data[i][5]) === String(b.token)) {
          sh.deleteRow(i + 1);
          return json_({ ok: true });
        }
      }
      return json_({ ok: false });
    }
    return json_({ ok: false });
  } catch (err) {
    return json_({ ok: false });
  } finally {
    lock.releaseLock();
  }
}
