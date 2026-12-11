function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Student Name",
        "Institute Name",
        "Event Type",
        "Score",
        "Total MCQs",
        "Percentage"
      ]);
      sheet.getRange(1, 1, 1, 7)
        .setFontWeight("bold")
        .setBackground("#0f766e")
        .setFontColor("#ffffff");
    }

    var data = JSON.parse(e.postData.contents);
    var timestamp = new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" });

    sheet.appendRow([
      timestamp,
      data.studentName || "Unknown",
      data.instituteName || "Not Provided",
      data.eventType || "Started Quiz",
      data.score !== undefined ? data.score : "-",
      data.total !== undefined ? data.total : "-",
      data.percentage !== undefined ? data.percentage + "%" : "-"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
