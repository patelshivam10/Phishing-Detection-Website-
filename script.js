function checkURL() {

    let url = document.getElementById("urlInput").value.trim();
    let result = document.getElementById("result");

    if (url === "") {
        result.innerHTML = "Please enter a URL.";
        return;
    }

    let warnings = [];

    // Check HTTPS
    if (!url.startsWith("https://")) {
        warnings.push("Website is not using HTTPS.");
    }

    // Check URL length
    if (url.length > 100) {
        warnings.push("URL is unusually long.");
    }

    // Check suspicious characters
    if (url.includes("@")) {
        warnings.push("URL contains '@', which can be suspicious.");
    }

    // Check IP address instead of domain
    let ipPattern = /https?:\/\/\d+\.\d+\.\d+\.\d+/;

    if (ipPattern.test(url)) {
        warnings.push("URL uses an IP address instead of a normal domain.");
    }

    if (warnings.length === 0) {

        result.innerHTML =
            "✅ No obvious phishing indicators detected.";

    } else {

        result.innerHTML =
            "⚠️ Suspicious indicators found:<br><br>" +
            warnings.map(w => "• " + w).join("<br>");
    }
}