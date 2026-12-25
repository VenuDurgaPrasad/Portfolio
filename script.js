
// Dark and Light Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});


// Portfolio Link
const portfolioURL = window.location.href;


// Share Panel
const shareBtn = document.getElementById("shareBtn");
const sharePanel = document.getElementById("sharePanel");

shareBtn.addEventListener("click", function () {
    sharePanel.classList.toggle("hidden");
});


// Copy Portfolio Link
const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");

copyBtn.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(portfolioURL);
        showToast("Portfolio Link Copied Successfully!");
    } catch (error) {
        showToast("Copy failed. Please copy the URL manually.");
    }
});

function showToast(message) {
    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(function () {
        toast.style.display = "none";
    }, 2500);
}


// Native Share
const nativeShareBtn = document.getElementById("nativeShareBtn");

nativeShareBtn.addEventListener("click", async function () {
    if (navigator.share) {
        try {
            await navigator.share({
                title: "Durga Prasad Venu - Portfolio",
                text: "Check out my professional portfolio.",
                url: portfolioURL
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                showToast("Sharing is not available.");
            }
        }
    } else {
        try {
            await navigator.clipboard.writeText(portfolioURL);
            showToast("Link copied. Share it with your contacts.");
        } catch (error) {
            showToast("Please copy the URL manually.");
        }
    }
});


// Social Sharing Links
const encodedURL = encodeURIComponent(portfolioURL);

document.getElementById("linkedinShare").href =
    "https://www.linkedin.com/sharing/share-offsite/?url=" + encodedURL;

document.getElementById("whatsappShare").href =
    "https://api.whatsapp.com/send?text=" + encodedURL;

document.getElementById("emailShare").href =
    "mailto:?subject=My%20Portfolio&body=" + encodedURL;


// Contact Form
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const recipient = "your-email@example.com";

    const subject = encodeURIComponent("Portfolio Contact from " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    window.location.href =
        "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
});


// Current Year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Close Share Panel when clicking outside
document.addEventListener("click", function (event) {
    if (!event.target.closest(".share-widget")) {
        sharePanel.classList.add("hidden");
    }
});
