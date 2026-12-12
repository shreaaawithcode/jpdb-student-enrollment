# Student Enrollment Form using JsonPowerDB

## Description

A simple web form to enroll students, built as the Micro Project of the
**Introduction to JsonPowerDB** course by Login2Xplore.

The form stores its data in JsonPowerDB (JPDB) using AJAX calls, without any
backend server of its own.

| Item | Value |
|---|---|
| Database | `SCHOOL-DB` |
| Relation | `STUDENT-TABLE` |
| Primary key | `Roll-No` |
| Fields | Roll-No, Full-Name, Class, Birth-Date, Address, Enrollment-Date |

### How the form works

1. On page load only **Roll-No** is enabled. All other fields and the
   **Save**, **Update** and **Reset** buttons are disabled.
2. Enter a Roll-No:
   - **Roll-No does not exist:** the other fields are enabled, along with
     **Save** and **Reset**.
   - **Roll-No exists:** the saved data is shown in the form. **Roll-No** stays
     disabled. **Update** and **Reset** are enabled.
3. All fields are required. If any field is empty, an alert is shown.
4. After **Save**, **Update** or **Reset**, the form goes back to its empty
   starting state.

## Benefits of using JsonPowerDB

- **Serverless:** the web page talks to the database directly with REST API
  calls, so no separate backend code is needed.
- **Simple to use:** JPDB commands such as PUT, GET_BY_KEY and UPDATE are plain
  JSON requests.
- **Lightweight and fast:** real-time, high performance database.
- **Multi-mode:** supports JSON document DB, RDBMS, key-value DB, GeoSpatial DB
  and Time Series DB functionality in one product.
- **Quick development:** the `jpdb-commons.js` library provides ready-made
  functions to create and execute requests.

## Technologies used

- HTML, CSS (Bootstrap 3)
- JavaScript, jQuery, AJAX
- JsonPowerDB (REST API) and `jpdb-commons.js`

## Project files

| File | Purpose |
|---|---|
| `index.html` | The Student Enrollment form |
| `script.js` | Form logic: validation, Save, Update, Reset and JPDB calls |
| `jpdb-commons.js` | JsonPowerDB helper library (provided in the course) |

## Setup and usage

1. Create a free account on JsonPowerDB and generate a **connection token**.
2. Open `script.js` and replace the placeholder with your token:
   ```javascript
   var connToken = "YOUR_CONNECTION_TOKEN";
   ```
   Never commit your real token to a public repository.
3. Open `index.html` in a web browser.
4. Enter a Roll-No and fill in the form.

The app uses the JPDB endpoint `https://api.login2explore.com:5577`.

## Release History

| Version | Date | Changes |
|---|---|---|
| 1.0.0 | 2026-12-12 | First release: Student Enrollment form with Save, Update and Reset, using JsonPowerDB (`SCHOOL-DB` / `STUDENT-TABLE`) |

## Project status

Completed as part of the Introduction to JsonPowerDB course.

## Sources

- Login2Xplore JsonPowerDB course: Introduction to JsonPowerDB
- JsonPowerDB documentation: http://login2explore.com/jpdb/docs.html
