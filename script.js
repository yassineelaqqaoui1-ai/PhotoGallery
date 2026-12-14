
function upDate(previewPic) {
    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";

    document.getElementById("image").textContent =
        previewPic.alt;
}

function unDo() {
    document.getElementById("image").style.backgroundImage =
        "url('')";

    document.getElementById("image").textContent =
        "Hover over an image below to display here.";
}

function addTabIndex() {
    console.log("Page loaded successfully");

    var images = document.getElementsByClassName("preview");

    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }

    console.log("Tabindex added to all images");
}
