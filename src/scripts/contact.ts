const form = document.querySelector<HTMLFormElement>('#contact-form');
const feedback = document.querySelector<HTMLElement>('#contact-status');
const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');

function setStatus(message: string, ok: boolean): void {
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = ok ? 'mt-4 text-sm text-emerald-300' : 'mt-4 text-sm text-red-300';
}

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form || !button) return;
  button.disabled = true;
  setStatus('Envoi en cours…', true);
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const data = (await response.json()) as { success?: boolean };
    if (response.ok && data.success) {
      form.reset();
      setStatus('Message envoyé. Je vous réponds sous deux jours ouvrés.', true);
    } else {
      setStatus("L'envoi a échoué. Écrivez-moi directement par e-mail.", false);
    }
  } catch {
    setStatus('Connexion impossible. Écrivez-moi directement par e-mail.', false);
  } finally {
    button.disabled = false;
  }
});
export {};
