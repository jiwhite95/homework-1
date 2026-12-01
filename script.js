document.addEventListener("DOMContentLoaded", () => {
    // ====================================================
    // 1. DOM INTERACTION (Show/Hide Details Toggle)
    // ====================================================
    const toggleBtns = document.querySelectorAll(".toggle-details-btn");

    toggleBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const content = btn.nextElementSibling;
            if (!content) return;

            const isVisible = content.classList.contains("is-visible");

            if (isVisible) {
                content.classList.remove("is-visible");
                btn.textContent = btn.textContent.replace("Hide", "Show").replace("Read My", "Show My");
                btn.setAttribute("aria-expanded", "false");
            } else {
                content.classList.add("is-visible");
                btn.textContent = btn.textContent.replace("Show", "Hide").replace("Read My", "Hide My");
                btn.setAttribute("aria-expanded", "true");
            }
        });
    });

    // ====================================================
    // 2. ACCESSIBLE FORM VALIDATION & LIVE INPUT STYLING
    // ====================================================
    const form = document.getElementById("contact-form");

    // Real-time CSS style change while typing in any text/email/textarea input
    const liveInputs = document.querySelectorAll("input[type='text'], input[type='email'], textarea");
    liveInputs.forEach((field) => {
        field.addEventListener("input", () => {
            if (field.value.trim().length > 0) {
                field.classList.add("is-typing");
            } else {
                field.classList.remove("is-typing");
            }
        });
    });

    if (form) {
        const nameInput = document.getElementById("full-name");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");

        const nameError = document.getElementById("name-error");
        const emailError = document.getElementById("email-error");
        const messageError = document.getElementById("message-error");
        const formStatus = document.getElementById("form-status");

        const clearFieldError = (input, errorSpan) => {
            input.removeAttribute("aria-invalid");
            errorSpan.textContent = "";
        };

        if (nameInput && nameError) {
            nameInput.addEventListener("input", () => clearFieldError(nameInput, nameError));
        }
        if (emailInput && emailError) {
            emailInput.addEventListener("input", () => clearFieldError(emailInput, emailError));
        }
        if (messageInput && messageError) {
            messageInput.addEventListener("input", () => clearFieldError(messageInput, messageError));
        }

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            if (nameError) nameError.textContent = "";
            if (emailError) emailError.textContent = "";
            if (messageError) messageError.textContent = "";
            if (formStatus) {
                formStatus.textContent = "";
                formStatus.className = "status-message";
            }

            let isValid = true;

            if (!nameInput.value.trim()) {
                nameInput.setAttribute("aria-invalid", "true");
                nameError.textContent = "Please enter your full name.";
                isValid = false;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                emailInput.setAttribute("aria-invalid", "true");
                emailError.textContent = "Please enter your email address.";
                isValid = false;
            } else if (!emailPattern.test(emailInput.value.trim())) {
                emailInput.setAttribute("aria-invalid", "true");
                emailError.textContent = "Please enter a valid email address (e.g. name@example.com).";
                isValid = false;
            }

            if (!messageInput.value.trim()) {
                messageInput.setAttribute("aria-invalid", "true");
                messageError.textContent = "Please enter a message before submitting.";
                isValid = false;
            }

            if (isValid) {
                formStatus.classList.add("success");
                formStatus.textContent = "Thank you! Your message has been sent successfully.";
                form.reset();
                liveInputs.forEach((field) => field.classList.remove("is-typing"));
            }
        });
    }

    // ====================================================
    // 3. DYNAMIC LIST (createElement, appendChild & remove)
    // ====================================================
    const milestoneInput = document.getElementById("milestone-input");
    const addMilestoneBtn = document.getElementById("add-milestone-btn");
    const milestoneList = document.getElementById("milestone-list");

    if (milestoneInput && addMilestoneBtn && milestoneList) {
        const addMilestoneItem = () => {
            const text = milestoneInput.value.trim();
            if (!text) return;

            const listItem = document.createElement("li");
            listItem.className = "dynamic-list-item";

            const itemText = document.createElement("span");
            itemText.textContent = text;

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "remove-item-btn";
            removeBtn.textContent = "Remove";
            removeBtn.setAttribute("aria-label", `Remove ${text}`);
            removeBtn.addEventListener("click", () => {
                listItem.remove();
            });

            listItem.appendChild(itemText);
            listItem.appendChild(removeBtn);
            milestoneList.appendChild(listItem);

            milestoneInput.value = "";
            milestoneInput.classList.remove("is-typing");
            milestoneInput.focus();
        };

        addMilestoneBtn.addEventListener("click", addMilestoneItem);

        milestoneInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                addMilestoneItem();
            }
        });
    }

    // ====================================================
    // 4. API FETCH WITH ERROR HANDLING (projects.html)
    // ====================================================
    const fetchBtn = document.getElementById("fetch-api-btn");
    const quoteText = document.getElementById("api-quote");
    const quoteAuthor = document.getElementById("api-author");

    if (fetchBtn && quoteText) {
        fetchBtn.addEventListener("click", () => {
            quoteText.textContent = "Fetching live advice from API...";
            if (quoteAuthor) quoteAuthor.textContent = "";

            fetch("https://api.adviceslip.com/advice")
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }
                    return response.json();
                })
                .then((data) => {
                    if (data && data.slip && data.slip.advice) {
                        quoteText.textContent = `"${data.slip.advice}"`;
                        if (quoteAuthor) quoteAuthor.textContent = "— Advice Slip API";
                    } else {
                        throw new Error("Invalid payload structure received.");
                    }
                })
                .catch((error) => {
                    console.error("Fetch Error:", error);
                    quoteText.textContent = "Unable to load live advice. Please check your network connection and try again.";
                    if (quoteAuthor) quoteAuthor.textContent = "";
                });
        });
    }
});