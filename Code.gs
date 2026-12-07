/**
 * 九年級生物暑輔互動教學平台 - Google Apps Script 雲端後端 (V2 實戰版)
 * 功能：
 * 1. LockService 排隊防併發撞車（35人同時作答不掉單）
 * 2. 同班同座號同單元 In-Place Update（原地覆寫更新，不洗板）
 * 3. 座號強制純文字補零（'01～'45），杜絕試算表自動排序錯亂
 * 4. _班級設定 分頁：雲端保存各班人數上限、空號、請假名單、必做題數、填空模式、一鍵放行
 *
 * 部署方式：
 * 1. 開啟 Google 試算表 → 擴充功能 → Apps Script，貼上本檔全部程式碼並儲存。
 * 2. 部署 → 新增部署 → 類型「網頁應用程式」→ 執行身分「我」→ 誰可以存取「所有人」。
 * 3. 複製產生的 Web App URL，貼入前端 app.js 的 GAS_WEB_APP_URL 變數即可。
 */

const CONFIG_SHEET_NAME = "_班級設定";

function getRecordSheetName_(className) {
  const safe = String(className || "暑輔A班").replace(/[\\\/\?\*\[\]:]/g, "_");
  return "紀錄_" + safe;
}

function padSeat_(seat) {
  const n = parseInt(seat, 10);
  if (isNaN(n)) return String(seat || "");
  return n < 10 ? "0" + n : String(n);
}

function ensureConfigSheet_(ss) {
  let sheet = ss.getSheetByName(CONFIG_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG_SHEET_NAME);
    sheet.appendRow(["班級名稱", "設定JSON", "最後更新時間"]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 3).setBackground("#0f766e").setFontColor("#ffffff").setFontWeight("bold");
  }
  return sheet;
}

function ensureRecordSheet_(ss, className) {
  const name = getRecordSheetName_(className);
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(["座號", "單元代號", "重點完成", "各題狀態JSON", "最後更新時間"]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 5).setBackground("#0f766e").setFontColor("#ffffff").setFontWeight("bold");
    sheet.getRange("A:A").setNumberFormat("@");
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action || "syncStudent";
    const nowStr = Utilities.formatDate(new Date(), "Asia/Taipei", "yyyy-MM-dd HH:mm:ss");

    // 動作 1：儲存班級／課堂設定（人數、空號、請假、必做題、填空模式等）
    if (action === "saveConfig") {
      const sheet = ensureConfigSheet_(ss);
      const className = String(payload.className || "暑輔A班");
      const configJson = JSON.stringify(payload.config || {});
      const lastRow = sheet.getLastRow();
      let foundRow = -1;

      if (lastRow >= 2) {
        const names = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
        for (let i = 0; i < names.length; i++) {
          if (String(names[i][0]) === className) {
            foundRow = i + 2;
            break;
          }
        }
      }

      if (foundRow > 0) {
        sheet.getRange(foundRow, 1, 1, 3).setValues([[className, configJson, nowStr]]);
      } else {
        sheet.appendRow([className, configJson, nowStr]);
      }
      return jsonOut_({ status: "success", action: "saveConfig", updatedAt: nowStr });
    }

    // 動作 2：學生同步本單元進度（In-Place Update：同班＋同座號＋同單元原地覆寫）
    if (action === "syncStudent") {
      const className = String(payload.className || "暑輔A班");
      const seatKey = padSeat_(payload.seat);
      const unitId = String(payload.unitId || "u1");
      const focusState = String(payload.focusState || "idle");
      const questionsJson = JSON.stringify(payload.questions || {});

      const sheet = ensureRecordSheet_(ss, className);
      const lastRow = sheet.getLastRow();
      let foundRow = -1;

      if (lastRow >= 2) {
        const keys = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
        for (let i = 0; i < keys.length; i++) {
          if (padSeat_(keys[i][0]) === seatKey && String(keys[i][1]) === unitId) {
            foundRow = i + 2;
            break;
          }
        }
      }

      const rowValues = ["'" + seatKey, unitId, focusState, questionsJson, nowStr];
      if (foundRow > 0) {
        sheet.getRange(foundRow, 1, 1, 5).setValues([rowValues]);
      } else {
        sheet.appendRow(rowValues);
        // 新增列後依單元與座號排序，保持試算表整潔
        if (sheet.getLastRow() >= 3) {
          sheet.getRange(2, 1, sheet.getLastRow() - 1, 5).sort([
            { column: 2, ascending: true },
            { column: 1, ascending: true }
          ]);
        }
      }

      return jsonOut_({ status: "success", action: "syncStudent", seat: seatKey, unitId: unitId, updatedAt: nowStr });
    }

    return jsonOut_({ status: "error", message: "Unknown action: " + action });
  } catch (error) {
    return jsonOut_({ status: "error", message: error.toString() });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const params = (e && e.parameter) ? e.parameter : {};
    const className = String(params.class || "暑輔A班");

    // 1. 讀取所有班級設定
    const allConfigs = {};
    const cfgSheet = ss.getSheetByName(CONFIG_SHEET_NAME);
    if (cfgSheet && cfgSheet.getLastRow() >= 2) {
      const cfgRows = cfgSheet.getRange(2, 1, cfgSheet.getLastRow() - 1, 2).getValues();
      cfgRows.forEach(r => {
        if (!r[0]) return;
        try {
          allConfigs[String(r[0])] = JSON.parse(r[1]);
        } catch (_) {}
      });
    }

    // 2. 讀取指定班級之各單元作答紀錄
    const records = {}; // { [unitId]: { [seatKey]: { focusState, questions, updatedAt } } }
    const recSheet = ss.getSheetByName(getRecordSheetName_(className));
    if (recSheet && recSheet.getLastRow() >= 2) {
      const recRows = recSheet.getRange(2, 1, recSheet.getLastRow() - 1, 5).getValues();
      recRows.forEach(r => {
        const seatKey = padSeat_(r[0]);
        const unitId = String(r[1] || "");
        if (!seatKey || !unitId) return;
        if (!records[unitId]) records[unitId] = {};
        let qObj = {};
        try { qObj = JSON.parse(r[3] || "{}"); } catch (_) {}
        records[unitId][seatKey] = {
          focusState: String(r[2] || "idle"),
          questions: qObj,
          updatedAt: String(r[4] || "")
        };
      });
    }

    return jsonOut_({
      status: "success",
      className: className,
      allConfigs: allConfigs,
      config: allConfigs[className] || null,
      records: records
    });
  } catch (error) {
    return jsonOut_({ status: "error", message: error.toString() });
  }
}
