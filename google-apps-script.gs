// 1. افتح Google Sheet جديد
// 2. من القائمة العلوية اختر: Extensions (الإضافات) > Apps Script
// 3. امسح الكود الموجود والصق هذا الكود ثم احفظ (Ctrl+S)
// 4. اضغط Deploy > New deployment > Web app
// 5. اختر Execute as: Me و Who has access: Anyone ثم اضغط Deploy وانسخ رابط الـ Web app

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // إضافة عناوين الأعمدة في أول صف إذا كان الجدول فارغاً
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["التاريخ والوقت", "الاسم", "الحالة", "عدد المرافقين", "كلمة للعروسين"]);
  }

  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.submittedAt || new Date().toLocaleString(),
    data.name || "",
    data.attending || "",
    data.guests || 0,
    data.message || ""
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
