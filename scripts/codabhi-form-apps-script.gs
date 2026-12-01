/**
 * CodAbhi — Google Sheet + Email form bridge
 *
 * IMPORTANT: Open this from the sheet itself:
 *   Sheet → Extensions → Apps Script → paste → Save
 * Then: Deploy → New deployment → Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the /exec URL into the site.
 */

var NOTIFY_EMAIL = "krmanish489@gmail.com";

function getSheet_() {
  // Works when the script is bound to the spreadsheet (recommended)
  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active.getSheets()[0];

  throw new Error(
    "Open Apps Script from your Codabhi form sheet (Extensions → Apps Script), then redeploy."
  );
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = getSheet_();

    var stamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || "Asia/Kolkata",
      "dd MMM yyyy, hh:mm a"
    );

    var row = [
      data.name || "",
      data.email || "",
      data.phone || "",
      data.projectType || "",
      data.message || "",
      stamp,
    ];

    sheet.appendRow(row);
    var lastRow = sheet.getLastRow();
    sheet
      .getRange(lastRow, 1, 1, 6)
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle");
    sheet.getRange(1, 1, 1, 6).setHorizontalAlignment("center");

    var subject =
      "New CodAbhi inquiry" +
      (data.projectType ? " — " + data.projectType : "") +
      " | " +
      (data.name || "Visitor");

    var body = [
      "New form submission from codabhi.com",
      "",
      "Name: " + (data.name || ""),
      "Email: " + (data.email || ""),
      "Phone Number: " + (data.phone || ""),
      "Project Type: " + (data.projectType || ""),
      "Message:",
      data.message || "",
      "",
      "Date/Time: " + stamp,
    ].join("\n");

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: data.email || NOTIFY_EMAIL,
      subject: subject,
      body: body,
    });

    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("CodAbhi form endpoint OK");
}
