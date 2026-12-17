// Accessible Interactive Photo Gallery
// Starting point: the Interactive Photo Gallery homework (upDate / unDo).
// New for the final project: onload -> addTabFocus() adds tabindex to each image.

const ORIGINAL_TEXT = "Hover over an image below to display here.";

function upDate(previewPic) {
  // Check that the event is triggering and inspect the image's alt and src
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  const image = document.getElementById("image");

  // Change the text of the #image div to the thumbnail's alt text
  image.innerHTML = previewPic.alt;

  // Change the background image of the #image div to the thumbnail's source
  image.style.backgroundImage = "url('" + previewPic.src + "')";

  image.classList.remove("empty");
}

function unDo() {
  console.log("unDo triggered");

  const image = document.getElementById("image");

  // Reset the background image back to the original value: url('')
  image.style.backgroundImage = "url('')";

  // Reset the text back to the original text
  image.innerHTML = ORIGINAL_TEXT;

  image.classList.add("empty");
}

// ---------- New for the final project: page-load event ----------

// onload calls this so every thumbnail becomes keyboard-focusable.
function addTabFocus() {
  console.log("onload event fired - addTabFocus() is adding tabindex attributes");

  // Loop through each image and add the tabindex attribute
  const previews = document.querySelectorAll("img.preview");
  for (let i = 0; i < previews.length; i++) {
    previews[i].setAttribute("tabindex", "0");
  }

  console.log("tabindex added to " + previews.length + " images");
}
