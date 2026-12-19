
# CyberShield – Password Strength Checker

A browser-based cybersecurity awareness tool that evaluates password strength using basic security requirements and provides suggestions to help users create stronger passwords.

## Live Demo

[Try CyberShield](https://stately-gecko-245be7.netlify.app/)

## Project Overview

CyberShield is a simple educational web application developed as part of the Lenovo Leap Next Gen Scholar Cyber Security Capstone Project.

It helps users understand the importance of creating strong passwords by checking their passwords against commonly recommended security requirements.

The application performs all password analysis locally within the browser. Passwords are not submitted to any server.

## Features

- Real-time password strength analysis.
- Show and hide password functionality.
- Minimum password length check (12 characters).
- Uppercase and lowercase letter verification.
- Number and special character verification.
- Password strength indicator.
- Suggestions for improving weak passwords.
- Reset functionality.
- Responsive user interface.

## Technologies Used

- HTML5 – Structure of the application.
- CSS3 – Styling and responsive design.
- JavaScript – Password analysis and interactive functionality.
- Visual Studio Code – Development environment.
- Netlify – Application deployment.

## Password Strength Levels

| Strength | Description |
|---|---|
| Very Weak | Fails most security requirements. |
| Weak | Meets only a few requirements. |
| Moderate | Meets some important requirements. |
| Strong | Meets most security requirements. |
| Very Strong | Meets all five defined requirements. |

## Project Structure

```text
Password-Strength-Checker/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a web browser.
4. Enter a sample password to explore the password strength checker.

## Privacy and Security

- Password analysis is performed locally in the browser.
- No password is transmitted to a backend server.
- Users should avoid entering their actual account passwords into educational testing tools.

## Limitations

This project uses a basic checklist-based scoring mechanism. It does not perform a complete password security audit or check password exposure in data breaches.

A high strength score does not guarantee that a password is unpredictable or completely secure.

## Future Scope

- Integration of common-password and predictable-pattern detection.
- Improved password strength estimation.
- Additional cybersecurity awareness resources.
- Multilingual educational content.
- Further improvements to accessibility and responsiveness.
- Guidance on multi-factor authentication and password managers.

## Author

Developed as part of the Lenovo Leap Next Gen Scholar Cyber Security Capstone Project.
