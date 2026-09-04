import { onBeforeUnmount, ref, watch } from "vue";

/**
 * The open state of a combo box popup or a context menu.
 *
 * A WPF Popup closes on its own when the mouse leaves the application or the user
 * presses Escape. The browser gives neither for free, so this closes on a pointer press
 * outside `rootEl` and on Escape. The listener is bound while the popup is open and
 * dropped when it closes, so a page full of these costs one listener at most.
 *
 * `pointerdown` and not `click`: a press outside has to close the popup before the
 * element under the pointer runs its own handler, so one press can move focus without
 * needing a second one.
 */
export function usePopup() {
  const rootEl = ref(null);
  const open = ref(false);

  function onPointerDown(event) {
    if (rootEl.value && !rootEl.value.contains(event.target)) open.value = false;
  }

  function onKeyDown(event) {
    if (event.key === "Escape") open.value = false;
  }

  function bind() {
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
  }

  function unbind() {
    document.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("keydown", onKeyDown);
  }

  watch(open, (isOpen) => (isOpen ? bind() : unbind()));
  onBeforeUnmount(unbind);

  return {
    rootEl,
    open,
    toggle: () => (open.value = !open.value),
    close: () => (open.value = false),
  };
}
