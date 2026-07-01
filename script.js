const FORM_ENDPOINT = "";

const toast = document.querySelector("[data-toast]");
const statusNode = document.querySelector("[data-form-status]");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4200);
}

function setStatus(message) {
  if (statusNode) {
    statusNode.textContent = message;
  }
  showToast(message);
}

document.querySelectorAll("[data-cta]").forEach((node) => {
  node.addEventListener("click", () => {
    window.dispatchEvent(
      new CustomEvent("authentric:cta", {
        detail: {
          id: node.dataset.cta,
          path: window.location.pathname,
          timestamp: new Date().toISOString(),
        },
      })
    );
  });
});

const form = document.querySelector("[data-lead-form]");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.source = "authentric_ai_agent_lp";
    payload.submitted_at = new Date().toISOString();

    try {
      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`Form endpoint returned ${response.status}`);
        }
      } else {
        localStorage.setItem("authentric_ai_agent_lp_last_lead", JSON.stringify(payload));
      }

      form.reset();
      setStatus("送信内容を受け付けました。公開時は送信先URLを接続してください。");
    } catch (error) {
      console.error(error);
      setStatus("送信に失敗しました。時間をおいて再度お試しください。");
    }
  });
}
