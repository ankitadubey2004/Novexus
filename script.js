 const words = ["Innovating Tomorrow", "AI-Powered Intelligence", "Smarter Businesses with Novexus"];
    const textEl = document.getElementById("dynamic-word");
    let index = 0;

    setInterval(() => {
      textEl.style.opacity = 0;
      setTimeout(() => {
        index = (index + 1) % words.length;
        textEl.textContent = words[index];
        textEl.style.opacity = 1;
      }, 500);
    }, 3000);