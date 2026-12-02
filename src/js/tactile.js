'use strict';

// A drag previews the part. Only a completed drop commits anything to the save.
function bindTactileDrag(button, {preview, clear, drop, activate}) {
    let drag = null;
    let suppressClick = false;
    button.ondragstart = event => event.preventDefault();
    button.onpointerdown = event => {
        if (!event.isPrimary || event.button !== 0 || button.disabled || drag) return;
        suppressClick = false;
        drag = {id: event.pointerId, x: event.clientX, y: event.clientY, moved: false};
        button.setPointerCapture(event.pointerId);
    };
    button.onpointermove = event => {
        if (drag?.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 6) return;
        drag.moved = true;
        preview(event, dx, dy);
    };
    button.onpointerup = event => {
        if (drag?.id !== event.pointerId) return;
        const {moved, x, y} = drag;
        drag = null;
        clear();
        if (moved) {
            suppressClick = true;
            drop(event, event.clientX - x, event.clientY - y);
        }
    };
    button.onpointercancel = button.onlostpointercapture = event => {
        if (drag?.id !== event.pointerId) return;
        drag = null;
        suppressClick = true;
        clear();
    };
    button.onclick = event => {
        if (event.detail && suppressClick) {
            suppressClick = false;
            return;
        }
        activate();
    };
}
