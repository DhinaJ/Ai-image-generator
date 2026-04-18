async function generateImage() {
  const prompt = document.getElementById("prompt").value;
  const loader = document.getElementById("loader");
  const img = document.getElementById("resultImage");
  const downloadBtn = document.getElementById("downloadBtn");
  // Set your API key here (never expose real keys in production)
  // No API key in frontend; handled by backend

  if (!prompt) {
    alert("Please enter a prompt!");
    return;
  }

  loader.style.display = "block";
  img.style.display = "none";
  downloadBtn.style.display = "none";

  try {
    const response = await fetch("http://localhost:3001/api/generate-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Image generation failed');
    }

    const blob = await response.blob();
    const imageUrl = URL.createObjectURL(blob);

    img.src = imageUrl;
    img.style.display = "block";

    downloadBtn.href = imageUrl;
    downloadBtn.style.display = "inline-block";

  } catch (error) {
    alert("Error generating image");
  }

  loader.style.display = "none";
}