// ==============================
// LOGIN
// ==============================

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value;

        const password =
            document.getElementById("loginPassword").value;

        if (email && password) {

            localStorage.setItem(
                "loginEmail",
                email
            );

            window.location.href =
                "personal.html";
        }

    });

}


// ==============================
// PERSONAL INFORMATION
// ==============================

const personalForm =
    document.getElementById("personalForm");

if (personalForm) {

    personalForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const photo =
            document.getElementById("profilePhoto").files[0];

        if (!photo) {

            alert("Please select your profile photo.");

            return;
        }


        const reader =
            new FileReader();


        reader.onload = function() {

            const personalData = {

                fullName:
                    document.getElementById("fullName").value,

                fatherName:
                    document.getElementById("fatherName").value,

                cnic:
                    document.getElementById("cnic").value,

                dob:
                    document.getElementById("dob").value,

                gender:
                    document.getElementById("gender").value,

                phone:
                    document.getElementById("phone").value,

                email:
                    document.getElementById("email").value,

                city:
                    document.getElementById("city").value,

                address:
                    document.getElementById("address").value,

                profilePhoto:
                    reader.result

            };


            localStorage.setItem(
                "personalData",
                JSON.stringify(personalData)
            );


            window.location.href =
                "education.html";

        };


        reader.readAsDataURL(photo);

    });

}


// ==============================
// EDUCATION
// ==============================

const educationForm =
    document.getElementById("educationForm");

if (educationForm) {

    educationForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const matricFile =
            document.getElementById("matricResult").files[0];

        const interFile =
            document.getElementById("interResult").files[0];


        if (!matricFile || !interFile) {

            alert(
                "Please upload both result cards."
            );

            return;
        }


        const educationData = {

            matricBoard:
                document.getElementById(
                    "matricBoard"
                ).value,

            matricYear:
                document.getElementById(
                    "matricYear"
                ).value,

            matricTotal:
                document.getElementById(
                    "matricTotal"
                ).value,

            matricObtained:
                document.getElementById(
                    "matricObtained"
                ).value,

            matricFile:
                matricFile.name,


            interProgram:
                document.getElementById(
                    "interProgram"
                ).value,

            interBoard:
                document.getElementById(
                    "interBoard"
                ).value,

            interYear:
                document.getElementById(
                    "interYear"
                ).value,

            interTotal:
                document.getElementById(
                    "interTotal"
                ).value,

            interObtained:
                document.getElementById(
                    "interObtained"
                ).value,

            interFile:
                interFile.name

        };


        localStorage.setItem(
            "educationData",
            JSON.stringify(educationData)
        );


        window.location.href =
            "programs.html";

    });

}


// ==============================
// PROGRAM SELECTION
// ==============================

const programForm =
    document.getElementById("programForm");

if (programForm) {

    programForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const program1 =
            document.getElementById(
                "program1"
            ).value;

        const program2 =
            document.getElementById(
                "program2"
            ).value;

        const program3 =
            document.getElementById(
                "program3"
            ).value;

        const campus =
            document.getElementById(
                "campus"
            ).value;


        if (
            program1 === program2 ||
            program1 === program3 ||
            program2 === program3
        ) {

            alert(
                "Please select different programs."
            );

            return;
        }


        const programData = {

            program1: program1,

            program2: program2,

            program3: program3,

            campus: campus

        };


        localStorage.setItem(
            "programData",
            JSON.stringify(programData)
        );


        window.location.href =
            "review.html";

    });

}


// ==============================
// REVIEW PAGE
// ==============================

if (document.getElementById("rName")) {

    const personal =
        JSON.parse(
            localStorage.getItem(
                "personalData"
            )
        );


    const education =
        JSON.parse(
            localStorage.getItem(
                "educationData"
            )
        );


    const programs =
        JSON.parse(
            localStorage.getItem(
                "programData"
            )
        );


    if (personal) {

        document.getElementById(
            "rName"
        ).textContent =
            personal.fullName;


        document.getElementById(
            "rFather"
        ).textContent =
            personal.fatherName;


        document.getElementById(
            "rCnic"
        ).textContent =
            personal.cnic;


        document.getElementById(
            "rDob"
        ).textContent =
            personal.dob;


        document.getElementById(
            "rGender"
        ).textContent =
            personal.gender;


        document.getElementById(
            "rPhone"
        ).textContent =
            personal.phone;


        document.getElementById(
            "rEmail"
        ).textContent =
            personal.email;


        document.getElementById(
            "rCity"
        ).textContent =
            personal.city;


        document.getElementById(
            "rAddress"
        ).textContent =
            personal.address;


        document.getElementById(
            "reviewPhoto"
        ).src =
            personal.profilePhoto;

    }


    if (education) {

        document.getElementById(
            "rMatricBoard"
        ).textContent =
            education.matricBoard;


        document.getElementById(
            "rMatricMarks"
        ).textContent =
            education.matricObtained +
            " / " +
            education.matricTotal;


        document.getElementById(
            "rInterProgram"
        ).textContent =
            education.interProgram;


        document.getElementById(
            "rInterBoard"
        ).textContent =
            education.interBoard;


        document.getElementById(
            "rInterMarks"
        ).textContent =
            education.interObtained +
            " / " +
            education.interTotal;


        document.getElementById(
            "rMatricFile"
        ).textContent =
            education.matricFile;


        document.getElementById(
            "rInterFile"
        ).textContent =
            education.interFile;

    }


    if (programs) {

        document.getElementById(
            "rProgram1"
        ).textContent =
            programs.program1;


        document.getElementById(
            "rProgram2"
        ).textContent =
            programs.program2;


        document.getElementById(
            "rProgram3"
        ).textContent =
            programs.program3;


        document.getElementById(
            "rCampus"
        ).textContent =
            programs.campus;

    }

}


// ==============================
// SUBMIT APPLICATION
// ==============================

function submitApplication() {

    const applicationNumber =
        "APP-2026-" +
        Math.floor(
            10000 +
            Math.random() * 90000
        );


    localStorage.setItem(
        "applicationNumber",
        applicationNumber
    );


    window.location.href =
        "application.html";

}


// ==============================
// APPLICATION PAGE
// ==============================

if (
    document.getElementById(
        "applicationNumber"
    )
) {

    const personal =
        JSON.parse(
            localStorage.getItem(
                "personalData"
            )
        );


    const education =
        JSON.parse(
            localStorage.getItem(
                "educationData"
            )
        );


    const programs =
        JSON.parse(
            localStorage.getItem(
                "programData"
            )
        );


    const applicationNumber =
        localStorage.getItem(
            "applicationNumber"
        );


    document.getElementById(
        "applicationNumber"
    ).textContent =
        applicationNumber;


    if (personal) {

        document.getElementById(
            "aName"
        ).textContent =
            personal.fullName;


        document.getElementById(
            "aFather"
        ).textContent =
            personal.fatherName;


        document.getElementById(
            "aCnic"
        ).textContent =
            personal.cnic;


        document.getElementById(
            "aDob"
        ).textContent =
            personal.dob;


        document.getElementById(
            "aGender"
        ).textContent =
            personal.gender;


        document.getElementById(
            "aPhone"
        ).textContent =
            personal.phone;


        document.getElementById(
            "aEmail"
        ).textContent =
            personal.email;


        document.getElementById(
            "aCity"
        ).textContent =
            personal.city;


        document.getElementById(
            "aAddress"
        ).textContent =
            personal.address;


        document.getElementById(
            "appPhoto"
        ).src =
            personal.profilePhoto;

    }


    if (education) {

        document.getElementById(
            "aMatric"
        ).textContent =
            education.matricObtained +
            " / " +
            education.matricTotal +
            " — " +
            education.matricBoard;


        document.getElementById(
            "aIntermediate"
        ).textContent =
            education.interObtained +
            " / " +
            education.interTotal +
            " — " +
            education.interProgram;


        document.getElementById(
            "aMatricFile"
        ).textContent =
            education.matricFile;


        document.getElementById(
            "aInterFile"
        ).textContent =
            education.interFile;

    }


    if (programs) {

        document.getElementById(
            "aProgram1"
        ).textContent =
            programs.program1;


        document.getElementById(
            "aProgram2"
        ).textContent =
            programs.program2;


        document.getElementById(
            "aProgram3"
        ).textContent =
            programs.program3;


        document.getElementById(
            "aCampus"
        ).textContent =
            programs.campus;

    }

}


// ==============================
// GENERATE CHALLAN
// ==============================

function generateChallan() {

    let challanNumber =
        localStorage.getItem(
            "challanNumber"
        );


    if (!challanNumber) {

        challanNumber =
            "CH-2026-" +
            Math.floor(
                100000 +
                Math.random() * 900000
            );


        localStorage.setItem(
            "challanNumber",
            challanNumber
        );

    }


    window.location.href =
        "challan.html";

}


// ==============================
// CHALLAN PAGE
// ==============================

if (
    document.getElementById(
        "challanNumber"
    )
) {

    const personal =
        JSON.parse(
            localStorage.getItem(
                "personalData"
            )
        );


    const programs =
        JSON.parse(
            localStorage.getItem(
                "programData"
            )
        );


    const applicationNumber =
        localStorage.getItem(
            "applicationNumber"
        );


    const challanNumber =
        localStorage.getItem(
            "challanNumber"
        );


    document.getElementById(
        "cApplication"
    ).textContent =
        applicationNumber;


    document.getElementById(
        "challanNumber"
    ).textContent =
        challanNumber;


    document.getElementById(
        "copy1"
    ).textContent =
        applicationNumber;


    document.getElementById(
        "copy2"
    ).textContent =
        applicationNumber;


    document.getElementById(
        "copy3"
    ).textContent =
        applicationNumber;


    if (personal) {

        document.getElementById(
            "cName"
        ).textContent =
            personal.fullName;


        document.getElementById(
            "cFather"
        ).textContent =
            personal.fatherName;


        document.getElementById(
            "cCnic"
        ).textContent =
            personal.cnic;


        document.getElementById(
            "cPhone"
        ).textContent =
            personal.phone;

    }


    if (programs) {

        document.getElementById(
            "cProgram"
        ).textContent =
            programs.program1;


        document.getElementById(
            "cCampus"
        ).textContent =
            programs.campus;

    }


    const dueDate =
        new Date();


    dueDate.setDate(
        dueDate.getDate() + 15
    );


    document.getElementById(
        "dueDate"
    ).textContent =
        dueDate.toLocaleDateString();

}


// ==============================
// BACK BUTTON
// ==============================

function goBack(page) {

    window.location.href = page;

}