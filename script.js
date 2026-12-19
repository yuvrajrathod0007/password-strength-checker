
/* =========================================
   CYBERSHIELD - PASSWORD STRENGTH CHECKER
   JavaScript Functionality
========================================= */


// 1. Selecting HTML Elements

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const strengthText = document.getElementById("strengthText");

const strengthBar = document.getElementById("strengthBar");

const strengthDescription = document.getElementById("strengthDescription");

const suggestionsList = document.getElementById("suggestionsList");

const resetButton = document.getElementById("resetButton");


// 2. Password Requirement Elements

const requirements = {
    length: document.getElementById("lengthCheck"),

    uppercase: document.getElementById("uppercaseCheck"),

    lowercase: document.getElementById("lowercaseCheck"),

    number: document.getElementById("numberCheck"),

    special: document.getElementById("specialCheck")
};


// 3. Password Analysis Function

function analyzePassword(password) {

    // Check each password requirement

    const checks = {

        length: password.length >= 12,

        uppercase: /[A-Z]/.test(password),

        lowercase: /[a-z]/.test(password),

        number: /[0-9]/.test(password),

        special: /[^A-Za-z0-9]/.test(password)

    };


    // Calculate score based on passed requirements

    const score = Object.values(checks).filter(Boolean).length;


    return {
        checks,
        score
    };

}


// 4. Update Password Requirement Checklist

function updateRequirements(checks) {

    Object.keys(requirements).forEach(key => {

        const requirement = requirements[key];

        const icon = requirement.querySelector(".check-icon");


        if (checks[key]) {

            requirement.classList.add("met");

            icon.textContent = "✓";

        } else {

            requirement.classList.remove("met");

            icon.textContent = "○";

        }

    });

}


// 5. Determine Password Strength

function getStrength(score) {

    if (score <= 1) {

        return {
            label: "Very Weak",
            color: "#ff647c",
            description: "Your password needs significant improvement."
        };

    }

    if (score === 2) {

        return {
            label: "Weak",
            color: "#ff9559",
            description: "Your password meets only a few basic requirements."
        };

    }

    if (score === 3) {

        return {
            label: "Moderate",
            color: "#ffbd59",
            description: "Your password meets some important requirements."
        };

    }

    if (score === 4) {

        return {
            label: "Strong",
            color: "#55baff",
            description: "Your password meets most of the security requirements."
        };

    }

    return {
        label: "Very Strong",
        color: "#35d69a",
        description: "Your password satisfies all five basic requirements."
    };

}


// 6. Update Strength Indicator

function updateStrength(score) {

    const strength = getStrength(score);


    // Update strength label

    strengthText.textContent = strength.label;

    strengthText.style.color = strength.color;


    // Update progress bar

    strengthBar.style.width = `${(score / 5) * 100}%`;

    strengthBar.style.backgroundColor = strength.color;


    // Update description

    strengthDescription.textContent = strength.description;

}


// 7. Generate Improvement Suggestions

function generateSuggestions(checks) {

    const suggestions = [];


    if (!checks.length) {

        suggestions.push(
            "Use at least 12 characters in your password."
        );

    }

    if (!checks.uppercase) {

        suggestions.push(
            "Include at least one uppercase letter (A-Z)."
        );

    }

    if (!checks.lowercase) {

        suggestions.push(
            "Include at least one lowercase letter (a-z)."
        );

    }

    if (!checks.number) {

        suggestions.push(
            "Include at least one number (0-9)."
        );

    }

    if (!checks.special) {

        suggestions.push(
            "Include at least one special character (!@#$%)."
        );

    }


    // Additional security recommendations

    if (suggestions.length === 0) {

        suggestions.push(
            "All five basic password requirements are satisfied."
        );

        suggestions.push(
            "Avoid reusing this password across different accounts."
        );

        suggestions.push(
            "Avoid predictable patterns and personal information."
        );

    }


    // Display suggestions on the webpage

    suggestionsList.innerHTML = "";


    suggestions.forEach(suggestion => {

        const listItem = document.createElement("li");

        listItem.textContent = suggestion;

        suggestionsList.appendChild(listItem);

    });

}


// 8. Main Password Checking Function

function checkPassword() {

    const password = passwordInput.value;


    // Handle empty password input

    if (password.length === 0) {

        resetResults();

        return;

    }


    // Analyze password

    const result = analyzePassword(password);


    // Update all application sections

    updateRequirements(result.checks);

    updateStrength(result.score);

    generateSuggestions(result.checks);

}


// 9. Reset Application Results

function resetResults() {

    // Reset requirement checklist

    Object.keys(requirements).forEach(key => {

        requirements[key].classList.remove("met");

        requirements[key].querySelector(".check-icon").textContent = "○";

    });


    // Reset strength indicator

    strengthText.textContent = "Not Entered";

    strengthText.style.color = "#9aa8c2";


    strengthBar.style.width = "0%";

    strengthBar.style.backgroundColor = "#ff647c";


    strengthDescription.textContent =
        "Enter a password to see its strength.";


    // Reset suggestions

    suggestionsList.innerHTML = "";

    const defaultSuggestion = document.createElement("li");

    defaultSuggestion.textContent =
        "Enter a test password to receive personalized suggestions.";

    suggestionsList.appendChild(defaultSuggestion);

}


// 10. Show / Hide Password Functionality

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.textContent = "Hide";

        togglePassword.setAttribute(
            "aria-label",
            "Hide password"
        );

    } else {

        passwordInput.type = "password";

        togglePassword.textContent = "Show";

        togglePassword.setAttribute(
            "aria-label",
            "Show password"
        );

    }

});


// 11. Live Password Analysis

passwordInput.addEventListener("input", checkPassword);


// 12. Reset Button Functionality

resetButton.addEventListener("click", function () {

    passwordInput.value = "";

    passwordInput.type = "password";

    togglePassword.textContent = "Show";

    togglePassword.setAttribute(
        "aria-label",
        "Show password"
    );

    resetResults();

    passwordInput.focus();

});


// 13. Initialize Application

resetResults();
