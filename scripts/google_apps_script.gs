/**
 * =============================================================================
 * HBOT Robotics Lab — Google Sheets Student Database (Apps Script Web App)
 * =============================================================================
 *
 * HƯỚNG DẪN CÀI ĐẶT (3 PHÚT, 0Đ):
 * 1. Tạo 1 Google Sheet mới (VD: "HBOT AMR - Danh sách học viên").
 * 2. Vào menu: Extensions (Tiện ích mở rộng) → Apps Script.
 * 3. Xóa code mặc định, dán toàn bộ file này vào và bấm Save (Ctrl+S).
 * 4. Bấm Deploy (Triển khai) → New deployment (Tạo triển khai mới):
 *    - Select type: Web app (Ứng dụng web)
 *    - Execute as: Me (Tôi)
 *    - Who has access: Anyone (Bất kỳ ai)
 * 5. Bấm Deploy → Authorize access → Copy URL dạng:
 *    https://script.google.com/macros/s/AKfycb.../exec
 * 6. Dán URL đó vào `orderWebhookUrl` trong `hbot_landing/src/config/site.ts`.
 *
 * (Tùy chọn sau này) Nếu dùng SePay: dán chính URL Web App này vào mục
 * Webhook trên SePay → tự động đối soát `Chờ CK` → `Đã thanh toán`.
 */

const SHEET_NAME = 'HocVien';
const HEADERS = [
  'Thời gian (VN)',
  'Mã đơn (Memo)',
  'Gói học',
  'Số tiền (VND)',
  'Họ và tên',
  'SĐT / Zalo',
  'Gmail (Drive & GitHub)',
  'Discord Username',
  'Trạng thái',
  'Cấp Drive',
  'Cấp GitHub',
  'Cấp Discord',
  'Ghi chú',
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#e2e8f0');
  }
  return sheet;
}

function formatVnTime_(isoString) {
  const d = isoString ? new Date(isoString) : new Date();
  return Utilities.formatDate(d, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss');
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse_({ ok: true, service: 'HBOT Student Database' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet_();

    // 1. Nhánh xử lý Webhook tự động từ SePay (tùy chọn)
    if (data.transferType === 'in' && data.content && data.transferAmount) {
      return handleSepayWebhook_(sheet, data);
    }

    // 2. Nhánh ghi nhận học viên đăng ký từ form Landing Page
    const memo = String(data.memo || '').trim().toUpperCase();
    const row = [
      formatVnTime_(data.timestamp),
      memo,
      String(data.tierName || data.tierCode || ''),
      Number(data.amountVnd || 0),
      String(data.name || ''),
      "'" + String(data.phone || ''), // Giữ số 0 đầu tiên của SĐT
      String(data.email || ''),
      String(data.discord || ''),
      'Chờ CK',
      false,
      false,
      false,
      '',
    ];

    sheet.appendRow(row);
    const newRowIdx = sheet.getLastRow();
    // Chuyển 3 cột Drive / GitHub / Discord thành checkbox để tích nhanh khi kích hoạt
    sheet.getRange(newRowIdx, 10, 1, 3).insertCheckboxes();

    return jsonResponse_({ ok: true, row: newRowIdx, memo: memo });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Đối soát tự động khi nhận webhook SePay:
 * Tìm dòng mới nhất có Mã đơn (Memo) nằm trong nội dung chuyển khoản và đang "Chờ CK".
 */
function handleSepayWebhook_(sheet, data) {
  // Bỏ toàn bộ khoảng trắng & ký tự đặc biệt để khớp chuẩn kể cả khi ngân hàng tự gộp/cắt dấu cách
  const contentCompact = String(data.content || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const paidAmount = Number(data.transferAmount || 0);
  const values = sheet.getDataRange().getValues();

  for (let i = values.length - 1; i >= 1; i--) {
    const rowMemoCompact = String(values[i][1] || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const expectedAmount = Number(values[i][3] || 0);
    const status = String(values[i][8] || '');

    if (rowMemoCompact && status === 'Chờ CK' && contentCompact.indexOf(rowMemoCompact) !== -1) {
      const newStatus = paidAmount >= expectedAmount ? 'Đã thanh toán' : 'CK thiếu (' + paidAmount + ')';
      sheet.getRange(i + 1, 9).setValue(newStatus);
      sheet.getRange(i + 1, 13).setValue(
        'SePay ' + formatVnTime_() + ' | +' + paidAmount + 'đ | ' + (data.gateway || '')
      );
      return jsonResponse_({ ok: true, matchedRow: i + 1, status: newStatus });
    }
  }

  return jsonResponse_({ ok: true, matchedRow: null, note: 'No matching pending order' });
}
