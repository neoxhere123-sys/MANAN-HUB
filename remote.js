(() => {
    const focusableSelector =
        'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

    function getFocusScope() {
        return document.querySelector("dialog[open]") ||
            document.querySelector("#modal.active") ||
            document;
    }

    function getFocusableElements() {
        return Array.from(getFocusScope().querySelectorAll(focusableSelector))
            .filter((element) => {
                const style = window.getComputedStyle(element);
                return element.getClientRects().length > 0 &&
                    style.visibility === "visible" &&
                    style.display !== "none" &&
                    !element.closest("[inert], [aria-hidden='true']");
            });
    }

    function getNextElement(current, direction, elements) {
        const currentRect = current.getBoundingClientRect();
        const currentX = currentRect.left + currentRect.width / 2;
        const currentY = currentRect.top + currentRect.height / 2;
        let nearest = null;
        let nearestScore = Infinity;

        elements.forEach((element) => {
            if (element === current) return;

            const rect = element.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const horizontalDistance = x - currentX;
            const verticalDistance = y - currentY;
            let primaryDistance;
            let crossDistance;

            if (direction === "ArrowRight" && horizontalDistance > 1) {
                primaryDistance = horizontalDistance;
                crossDistance = Math.abs(verticalDistance);
            } else if (direction === "ArrowLeft" && horizontalDistance < -1) {
                primaryDistance = -horizontalDistance;
                crossDistance = Math.abs(verticalDistance);
            } else if (direction === "ArrowDown" && verticalDistance > 1) {
                primaryDistance = verticalDistance;
                crossDistance = Math.abs(horizontalDistance);
            } else if (direction === "ArrowUp" && verticalDistance < -1) {
                primaryDistance = -verticalDistance;
                crossDistance = Math.abs(horizontalDistance);
            } else {
                return;
            }

            if (crossDistance > primaryDistance * 2) return;

            const score = primaryDistance + crossDistance * 1.5;
            if (score < nearestScore) {
                nearest = element;
                nearestScore = score;
            }
        });

        return nearest;
    }

    document.addEventListener("keydown", (event) => {
        if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key) ||
            event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        const elements = getFocusableElements();
        if (elements.length === 0) return;

        const current = elements.includes(document.activeElement)
            ? document.activeElement
            : null;
        const next = current
            ? getNextElement(current, event.key, elements)
            : elements[0];

        if (!next) return;

        event.preventDefault();
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
})();
