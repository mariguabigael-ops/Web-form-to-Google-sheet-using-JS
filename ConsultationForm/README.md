
### CONSULTATION AND ANALYSIS FORM

A pink-themed Hairdresser Consultation & Analysis Web Application that collects client service details and automatically stores them in Google Sheets using Google Apps Script.

### Project Overview

This project is designed for a hairdresser to:
Record client visit details


Track services provided


Store hair history


Record cost and payment


Automatically send data to Google Sheets


Display a confirmation message after submission


Clear the form after successful submission
Form Fields
The form collects the following information:

date
name
hairdresser
service
condition
quality
products
History of the hair

### Project Structure

src/
│
├── index.html
├── style.css
└── script.js

README.md


### UI Design

Theme: Pink

Background: Blurred 16:9 image
Clean centered card layout
Rounded inputs and modern button styling
Background Image Source:
https://i.pinimg.com/736x/88/eb/ee/88ebee57a7a2ad34ddbe754d49b5f4b0.jpg

### Google Sheets Integration

This project uses Google Apps Script Web App to receive form data and append it to a Google Spreadsheet.
Spreadsheet Column Order
The Google Sheet must have these columns in this exact order:

date
name
hairdresser
service
condition
quality
products
History of the hair

Google Apps Script Code
function doPost(e) {
 const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 const data = JSON.parse(e.postData.contents);

 sheet.appendRow([
   data.time,
   data.clientName,
   data.provider,
   data.service,
   data.product,
   data.history,


 ]);

 return ContentService
   .createTextOutput("success")
   .setMimeType(ContentService.MimeType.TEXT);
}

NOTE : THESE FIELDS SHOULD BE THE SAME IN THE SHEET.


### Deployment Settings

When deploying the Apps Script:
Type: Web App


Execute as: Me


Who has access: Anyone


Copy the /exec Web App URL into script.js

### How It Works

User fills the form


User clicks Submit


JavaScript:


Prevents page reload


Collects form data


Sends JSON data to Google Apps Script


Apps Script:


Receives data


Appends new row to Google Sheet


Form resets


Green success message appears

### Technologies Used

HTML


CSS3


JavaScript (Vanilla)


Google Apps Script


Google Sheets API (via Apps Script)