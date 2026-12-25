(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Smooth scroll to #contact and focus the first form field when clicking Book/Request CTAs
  const firstField = document.getElementById("full-name");
  document.querySelectorAll('a[href="#contact"]').forEach((cta) => {
    cta.addEventListener("click", () => {
      if (!firstField) return;
      window.setTimeout(() => {
        firstField.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Survey Request AJAX submission via FormSubmit
  const form = document.getElementById("survey-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("survey-submit");
  const subjectInput = document.getElementById("form-subject");
  const surveyTypeSelect = document.getElementById("survey-type");
  const otherSurveyWrap = document.getElementById("other-survey-wrap");
  const otherSurveyInput = document.getElementById("other-survey-type");

  const syncOtherSurvey = (shouldFocus) => {
    if (!surveyTypeSelect || !otherSurveyWrap || !otherSurveyInput) return;
    const isOther = surveyTypeSelect.value === "Other";
    otherSurveyWrap.hidden = !isOther;
    otherSurveyInput.required = isOther;
    if (!isOther) {
      otherSurveyInput.value = "";
      otherSurveyInput.classList.remove("is-invalid");
    } else if (shouldFocus) {
      otherSurveyInput.focus();
    }
  };

  if (surveyTypeSelect) {
    surveyTypeSelect.addEventListener("change", () => syncOtherSurvey(true));
    syncOtherSurvey(false);
  }

  if (form && statusEl && submitBtn) {
    const showStatus = (type, badge, message) => {
      statusEl.hidden = false;
      statusEl.className = "form-status " + (type === "success" ? "is-success" : "is-error");
      statusEl.innerHTML = "";
      const badgeEl = document.createElement("span");
      badgeEl.className = "status-badge";
      badgeEl.textContent = badge;
      const textEl = document.createElement("span");
      textEl.textContent = message;
      statusEl.append(badgeEl, textEl);
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.addEventListener("input", () => el.classList.remove("is-invalid"));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.hidden = true;

      // Client-side validation for required fields
      const requiredEls = Array.from(form.querySelectorAll("[required]"));
      let firstInvalid = null;
      requiredEls.forEach((el) => {
        const valid = el.checkValidity() && el.value.trim().length > 0;
        el.classList.toggle("is-invalid", !valid);
        if (!valid && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        showStatus("error", "CHECK FIELDS", "Please fill in all required fields marked with * before submitting.");
        return;
      }

      // Build dynamic subject preserving the exact [Dill Bros Website] Survey Request prefix
      const county = (document.getElementById("county")?.value || "").trim();
      const addr = (document.getElementById("property-address")?.value || "").trim();
      const suffixParts = [county ? county + " Co." : "", addr].filter(Boolean);
      if (subjectInput) {
        subjectInput.value = suffixParts.length
          ? "[Dill Bros Website] Survey Request — " + suffixParts.join(" — ")
          : "[Dill Bros Website] Survey Request";
      }

      const origHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = "<span>Sending Request...</span>";

      try {
        const data = new FormData(form);
        const res = await fetch("https://formsubmit.co/ajax/info@dillbrosls.com", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });

        const payload = await res.json().catch(() => ({}));
        if (!res.ok || payload.success === "false" || payload.success === false) {
          throw new Error(payload.message || "Submission error");
        }

        form.reset();
        const stateInput = document.getElementById("state");
        if (stateInput) stateInput.value = "MO";
        syncOtherSurvey(false);
        showStatus(
          "success",
          "RECEIVED",
          "Request received — we'll pull initial records and follow up shortly."
        );
      } catch (_err) {
        showStatus(
          "error",
          "SEND FAILED",
          "We couldn't reach the submission service right now. Please try again in a moment."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origHtml;
      }
    });
  }
})();
