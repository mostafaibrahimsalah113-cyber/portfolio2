document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#contact-form");

    if (!form) return;

    const nameInput = form.querySelector("#name");
    const emailInput = form.querySelector("#email");
    const messageInput = form.querySelector("#message");
    const submitButton = form.querySelector('button[type="submit"]');
    const status = form.querySelector("#form-status");

    if (!nameInput || !emailInput || !messageInput || !submitButton || !status) return;

    const setStatus = (message, type) => {
        status.textContent = message;
        status.className = `form-status ${type}`;
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        nameInput.value = nameInput.value.trim();
        emailInput.value = emailInput.value.trim();
        messageInput.value = messageInput.value.trim();

        if (!form.checkValidity()) {
            form.reportValidity();
            setStatus("Please complete all fields correctly.", "error");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" }
            });

            if (!response.ok) {
                throw new Error("Unable to send message");
            }

            setStatus("Thank you! Your message has been sent.", "success");
            form.reset();
        } catch {
            setStatus("Sorry, your message could not be sent. Please try again.", "error");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        }
    });
});
