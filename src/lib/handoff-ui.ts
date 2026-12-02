import { consumeIncomingText, sendToTool } from './text-utils';

export function setupHandoffBanner(onApplyText: (text: string) => void, onReset: () => void): boolean {
  const incoming = consumeIncomingText();
  const banner = document.querySelector<HTMLElement>('[data-handoff-banner]');
  const sourceEl = document.querySelector<HTMLElement>('[data-handoff-source]');
  const clearBtn = document.querySelector<HTMLButtonElement>('[data-handoff-clear]');

  if (incoming && incoming.text) {
    onApplyText(incoming.text);
    if (banner && sourceEl) {
      sourceEl.textContent = incoming.from;
      banner.hidden = false;
    }
    clearBtn?.addEventListener('click', () => {
      if (banner) banner.hidden = true;
      onReset();
    });
    return true;
  }

  return false;
}

export function setupSendToMenus(getText: () => string, currentToolName: string): void {
  const menus = document.querySelectorAll<HTMLElement>('[data-send-menu]');

  menus.forEach((menu) => {
    const trigger = menu.querySelector<HTMLButtonElement>('[data-send-trigger]');
    const dropdown = menu.querySelector<HTMLElement>('[data-send-dropdown]');
    const items = menu.querySelectorAll<HTMLButtonElement>('[data-send-target]');

    if (!trigger || !dropdown) return;

    const close = () => {
      dropdown.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    };

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = dropdown.hidden;
      document.querySelectorAll<HTMLElement>('[data-send-dropdown]').forEach((el) => {
        el.hidden = true;
      });
      document.querySelectorAll<HTMLButtonElement>('[data-send-trigger]').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
      });
      dropdown.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    items.forEach((item) => {
      item.addEventListener('click', () => {
        const target = item.dataset.sendTarget;
        if (!target) return;
        close();
        sendToTool(target, getText(), currentToolName);
      });
    });

    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target as Node)) {
        close();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !dropdown.hidden) {
        close();
        trigger.focus();
      }
    });
  });
}
