/* Wilson Quintero - CSS Interaction and JavaScript practice */
// Clicking the button changes the coding tip. This uses a click event,
// an array, and textContent to update the page without reloading it.
const codingTips = [
    "Small, regular practice is a great way to improve your web development skills.",
    "Use semantic HTML elements to give your page a clear and meaningful structure.",
    "CSS Grid is useful for arranging content in rows and columns.",
    "Use a browser's developer tools to inspect styles and find layout problems.",
    "Give links and buttons clear labels so visitors know what will happen when they click."
];

const tipButton = document.querySelector("#coding-tip-button");
const tipText = document.querySelector("#coding-tip-text");
let currentTip = 0;

if (tipButton && tipText) {
    tipButton.addEventListener("click", function () {
        currentTip = (currentTip + 1) % codingTips.length;
        tipText.textContent = codingTips[currentTip];
        tipButton.textContent = currentTip === codingTips.length - 1
            ? "Start again ↻"
            : "Show another tip →";
    });
}

// Week 16: open gallery images without creating extra browser tabs.
const preview = document.querySelector("#gallery-preview");
const previewImage = document.querySelector("#preview-image");
const previewCaption = document.querySelector("#preview-caption");
const closePreview = document.querySelector("#close-preview");

if (preview && previewImage && previewCaption && closePreview && typeof preview.showModal === "function") {
    let lastGalleryLink;
    document.querySelectorAll(".gallery-card a").forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            lastGalleryLink = link;
            previewImage.src = link.href;
            previewImage.alt = link.querySelector("img").alt;
            previewCaption.textContent = link.closest("figure").querySelector("figcaption strong").textContent;
            preview.showModal();
        });
    });
    closePreview.addEventListener("click", function () {
        preview.close();
    });
    preview.addEventListener("close", function () {
        if (lastGalleryLink) lastGalleryLink.focus();
    });
}
