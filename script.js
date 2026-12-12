// ---- Configuration ----
// Put your own JsonPowerDB connection token here on YOUR computer.
// Do NOT commit your real token to a public GitHub repository.
var connToken = "YOUR_CONNECTION_TOKEN";
var jpdbBaseURL = "https://api.login2explore.com:5577";
var jpdbIRL = "/api/irl";
var jpdbIML = "/api/iml";
var studentDBName = "SCHOOL-DB";
var studentRelationName = "STUDENT-TABLE";

// Record number of the student currently shown in the form.
// JPDB needs it to UPDATE that record.
var currentRecNo = null;

// ---- Form state ----

// Empty form: only Roll-No is enabled, everything else is disabled.
function resetForm() {
    $("#rollNo").val("");
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");

    $("#rollNo").prop("disabled", false);
    $("#fullName").prop("disabled", true);
    $("#studentClass").prop("disabled", true);
    $("#birthDate").prop("disabled", true);
    $("#address").prop("disabled", true);
    $("#enrollmentDate").prop("disabled", true);

    $("#save").prop("disabled", true);
    $("#update").prop("disabled", true);
    $("#reset").prop("disabled", true);

    currentRecNo = null;
    $("#rollNo").focus();
}

// Enables the data entry fields (everything except Roll-No).
function enableDataFields() {
    $("#fullName").prop("disabled", false);
    $("#studentClass").prop("disabled", false);
    $("#birthDate").prop("disabled", false);
    $("#address").prop("disabled", false);
    $("#enrollmentDate").prop("disabled", false);
}

// Shows a record (returned by JPDB) in the form.
function fillData(resJsonObj) {
    var lvData = JSON.parse(resJsonObj.data);
    currentRecNo = lvData.rec_no;

    var record = lvData.record;
    $("#fullName").val(record["Full-Name"]);
    $("#studentClass").val(record["Class"]);
    $("#birthDate").val(record["Birth-Date"]);
    $("#address").val(record["Address"]);
    $("#enrollmentDate").val(record["Enrollment-Date"]);
}

// ---- Validation ----

// Returns the form data as a JSON string, or "" if any field is empty.
function validateData() {
    var rollNo = $("#rollNo").val().trim();
    var fullName = $("#fullName").val().trim();
    var studentClass = $("#studentClass").val().trim();
    var birthDate = $("#birthDate").val().trim();
    var address = $("#address").val().trim();
    var enrollmentDate = $("#enrollmentDate").val().trim();

    if (rollNo === "") {
        alert("Roll-No is Required Value");
        $("#rollNo").focus();
        return "";
    }
    if (fullName === "") {
        alert("Full-Name is Required Value");
        $("#fullName").focus();
        return "";
    }
    if (studentClass === "") {
        alert("Class is Required Value");
        $("#studentClass").focus();
        return "";
    }
    if (birthDate === "") {
        alert("Birth-Date is Required Value");
        $("#birthDate").focus();
        return "";
    }
    if (address === "") {
        alert("Address is Required Value");
        $("#address").focus();
        return "";
    }
    if (enrollmentDate === "") {
        alert("Enrollment-Date is Required Value");
        $("#enrollmentDate").focus();
        return "";
    }

    var jsonStrObj = {
        "Roll-No": rollNo,
        "Full-Name": fullName,
        "Class": studentClass,
        "Birth-Date": birthDate,
        "Address": address,
        "Enrollment-Date": enrollmentDate
    };
    return JSON.stringify(jsonStrObj);
}

// ---- JPDB operations ----

// Runs when the user leaves the Roll-No field.
// Checks if this Roll-No already exists (GET_BY_KEY).
function getStudent() {
    var rollNo = $("#rollNo").val().trim();
    if (rollNo === "") {
        return;
    }

    var keyJson = JSON.stringify({"Roll-No": rollNo});
    var getRequest = createGET_BY_KEYRequest(connToken, studentDBName, studentRelationName, keyJson);

    jQuery.ajaxSetup({async: false});
    var resJsonObj = executeCommandAtGivenBaseUrl(getRequest, jpdbBaseURL, jpdbIRL);
    jQuery.ajaxSetup({async: true});

    if (resJsonObj.status === 400) {
        // New Roll-No: allow Save
        enableDataFields();
        $("#save").prop("disabled", false);
        $("#reset").prop("disabled", false);
        $("#fullName").focus();
    } else if (resJsonObj.status === 200) {
        // Existing Roll-No: show data and allow Update
        $("#rollNo").prop("disabled", true);
        fillData(resJsonObj);
        enableDataFields();
        $("#update").prop("disabled", false);
        $("#reset").prop("disabled", false);
        $("#fullName").focus();
    } else {
        // For example 401 INVALID TOKEN
        alert("Error: " + resJsonObj.message);
        resetForm();
    }
}

function saveStudent() {
    var jsonStr = validateData();
    if (jsonStr === "") {
        return;
    }

    var putRequest = createPUTRequest(connToken, jsonStr, studentDBName, studentRelationName);

    jQuery.ajaxSetup({async: false});
    var resJsonObj = executeCommandAtGivenBaseUrl(putRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({async: true});

    if (resJsonObj.status === 200) {
        alert("Student saved successfully");
    } else {
        alert("Save failed: " + resJsonObj.message);
    }
    resetForm();
}

function updateStudent() {
    var jsonStr = validateData();
    if (jsonStr === "") {
        return;
    }

    var updateRequest = createUPDATERecordRequest(connToken, jsonStr, studentDBName, studentRelationName, currentRecNo);

    jQuery.ajaxSetup({async: false});
    var resJsonObj = executeCommandAtGivenBaseUrl(updateRequest, jpdbBaseURL, jpdbIML);
    jQuery.ajaxSetup({async: true});

    if (resJsonObj.status === 200) {
        alert("Student updated successfully");
    } else {
        alert("Update failed: " + resJsonObj.message);
    }
    resetForm();
}

// ---- Page load ----
$(document).ready(function () {
    resetForm();
});