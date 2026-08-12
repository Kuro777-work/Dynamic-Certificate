const form = document.getElementById("form");

const container = document.querySelector(".container");
const heading = document.getElementById("heading");
const certificate = document.getElementById("certificate");

const nameInput = document.getElementById("fname");
const rollnoInput = document.getElementById("rollno");
const courseInput = document.getElementById("course");
const instructorInput = document.getElementById("instructorInput");

const certificateName = document.getElementById("userName");
const certificateRollno = document.getElementById("rollNumber");
const certificateCourse = document.getElementById("courseName");
const certificateInstructor = document.getElementById("instructorName");
const certificateDate = document.getElementById("date");

const pdf = document.getElementById("pdf");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    // 1. Get trimmed values
    const nameVal = nameInput.value.trim();
    const rollnoVal = rollnoInput.value.trim();
    const courseVal = courseInput.value.trim();
    const instructorVal = instructorInput.value.trim();

    // 2. Clear previous error messages
    clearErrors();

    // 3. Check for empty fields
    let isValid = true;

    if (nameVal === "") {
        showError(nameInput, "Full Name is required.");
        isValid = false;
    }

    if (rollnoVal === "") {
        showError(rollnoInput, "Roll Number is required.");
        isValid = false;
    }

    if (courseVal === "") {
        showError(courseInput, "Course Name is required.");
        isValid = false;
    }

    if (instructorVal === "") {
        showError(instructorInput, "Instructor Name is required.");
        isValid = false;
    }

    // Stop execution if form validation fails
    if (!isValid) return;

    // 4. Populate Certificate elements
    certificateName.textContent = nameVal;
    certificateRollno.textContent = "Roll No: " + rollnoVal;
    certificateCourse.textContent = courseVal;
    certificateInstructor.textContent = instructorVal;
    certificateDate.textContent = new Date().toLocaleDateString();

    // 5. Hide form & show certificate
    container.style.display = "none";
    heading.style.display = "none";
    certificate.style.display = "block";
    pdf.style.display = "block";
});


// VALIDATION HELPERS

function showError(inputElement, message) {
    inputElement.classList.add("input-error");
    
    const errorSpan = document.createElement("small");
    errorSpan.className = "error-message";
    errorSpan.innerText = message;
    
    inputElement.parentNode.insertBefore(errorSpan, inputElement.nextSibling);
}

function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((msg) => msg.remove());

    const errorInputs = document.querySelectorAll(".input-error");
    errorInputs.forEach((input) => input.classList.remove("input-error"));
}


// DOWNLOAD PDF

pdf.addEventListener("click", () => {
    const options = {
        margin: 0,
        filename: `${nameInput.value.trim() || "certificate"}-certificate.pdf`,
        image: {
            type: "jpeg",
            quality: 0.98
        },
        html2canvas: {
            scale: 2,
            useCORS: true,
            scrollY: 0,
            scrollX: 0
        },
        jsPDF: {
            unit: "px",
            format: [1020, 670],
            orientation: "landscape"
        }
    };

    html2pdf()
        .set(options)
        .from(certificate)
        .save();
});