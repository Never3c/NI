async function summarizeText() {
    const text = document.getElementById("inputText").value;

    const response = await fetch("/summarize", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: text })
    });

    const data = await response.json();

    if (data.summary) {
        document.getElementById("output").innerText = data.summary;
    } else {
        document.getElementById("output").innerText = "Error summarizing text.";
    }
}
