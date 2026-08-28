document.getElementById("sendBtn").addEventListener("click", () => {
  const targetInput = document.getElementById("target");
  const bugTypeInput = document.getElementById("bug-type");
  const loader = document.getElementById("loading-overlay");

  const target = targetInput.value.trim();
  const bug = bugTypeInput.value;

  // Hakikisha namba ya target imejazwa
  if (!target) {
    alert("Tafadhali weka namba ya target kwanza!");
    return;
  }

  // Onyesha loading animation ya kisasa
  if (loader) loader.classList.add("active");

  // Tuma ombi kwenda kwenye server (API)
  fetch("/api/crash", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target, bug })
  })
  .then(res => res.json())
  .then(data => {
    // Ficha loading animation
    if (loader) loader.classList.remove("active");
    
    // Onyesha ujumbe ukitoka server
    alert(data.message || "Imetumwa kwa mafanikio!");
    
    // Safisha namba baada ya kutuma (hiari)
    if (data.success) {
      targetInput.value = "";
    }
  })
  .catch(err => {
    // Ficha loading animation hata kama kukitokea hitilafu
    if (loader) loader.classList.remove("active");
    
    console.error("Error:", err);
    alert("Kosa: Imeshindikana kuwasiliana na server!");
  });
});
