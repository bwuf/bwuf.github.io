const preview = document.createElement("figure");
const image = document.createElement("img");

preview.className = "project-preview";
preview.setAttribute("aria-hidden", "true");
image.alt = "";
preview.append(image);
document.body.append(preview);

let hoveredLink = null;

function positionPreview(event) {
	const { width, height } = preview.getBoundingClientRect();
	const gap = 18;
	const left = event.clientX + gap + width <= window.innerWidth
		? event.clientX + gap
		: event.clientX - gap - width;
	const top = event.clientY + gap + height <= window.innerHeight
		? event.clientY + gap
		: event.clientY - gap - height;

	preview.style.left = `${Math.max(8, left)}px`;
	preview.style.top = `${Math.max(8, top)}px`;
}

document.addEventListener("pointerover", (event) => {
	if (event.pointerType === "touch") return;

	const link = event.target.closest("a[data-preview-image]");
	if (!link || link === hoveredLink) return;

	hoveredLink = link;
	image.src = link.dataset.previewImage;
	image.alt = "";
	preview.classList.add("is-visible");
	positionPreview(event);
});

document.addEventListener("pointermove", (event) => {
	if (hoveredLink && event.pointerType !== "touch") {
		positionPreview(event);
	}
});

document.addEventListener("pointerout", (event) => {
	if (!hoveredLink || hoveredLink.contains(event.relatedTarget)) return;
	if (event.target.closest("a[data-preview-image]") !== hoveredLink) return;

	hoveredLink = null;
	preview.classList.remove("is-visible");
});