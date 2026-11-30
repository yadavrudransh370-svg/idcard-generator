
const form = document.getElementById("studentForm");

function readImage(file, callback) {
    if (!file) {
        callback(null);
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        callback(event.target.result);
    };

    reader.readAsDataURL(file);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const course = document.getElementById("course").value.trim();
    const college = document.getElementById("college").value.trim();

    if (!name || !roll || !course || !college) {
        alert("Please fill all required details!");
        return;
    }

    document.getElementById("studentName").textContent = name;
    document.getElementById("studentRoll").textContent = roll;
    document.getElementById("studentCourse").textContent = course;
    document.getElementById("collegeName").textContent = college;

    const dob = document.getElementById("dob").value;
    const phone = document.getElementById("phone").value;
    const valid = document.getElementById("valid").value;

    document.getElementById("studentDob").textContent =
        dob ? dob.split("-").reverse().join("/") : "--";

    document.getElementById("studentPhone").textContent =
        phone || "--";

    document.getElementById("validDate").textContent =
        "Valid Until: " + (valid || "--");

    const photo = document.getElementById("photo").files[0];
    const signature = document.getElementById("signature").files[0];

    if (!photo) {
        alert("Please upload a student photo!");
        return;
    }

    if (photo && !photo.type.startsWith("image/")) {
        alert("Please select a valid photo!");
        return;
    }

    if (signature && !signature.type.startsWith("image/")) {
        alert("Please select a valid signature image!");
        return;
    }

    readImage(photo, function(result) {
        document.getElementById("studentPhoto").src = result;

        readImage(signature, function(signResult) {
            document.getElementById("studentSignature").src =
                signResult || "https://placehold.co/150x50?text=Signature";

            alert("Student ID Card Generated Successfully!");
        });
    });
});

function resetCard() {
    form.reset();

    document.getElementById("studentName").textContent = "Student Name";
    document.getElementById("studentRoll").textContent = "0000";
    document.getElementById("studentCourse").textContent = "Course";
    document.getElementById("collegeName").textContent = "YOUR COLLEGE";
    document.getElementById("studentDob").textContent = "DD/MM/YYYY";
    document.getElementById("studentPhone").textContent = "0000000000";
    document.getElementById("validDate").textContent = "Valid Until: --";

    document.getElementById("studentPhoto").src =
        "https://placehold.co/120x140?text=PHOTO";

    document.getElementById("studentSignature").src =
        "https://placehold.co/150x50?text=Signature";
}

function printCard() {
    if (document.getElementById("studentName").textContent === "Student Name") {
        alert("Please generate an ID card first!");
        return;
    }

    window.print();
}
