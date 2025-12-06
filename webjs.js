 document.addEventListener("DOMContentLoaded", loadQuotes);

  function loadQuotes() {
    const quotes = JSON.parse(localStorage.getItem("quotes")) || [];
    const list = document.getElementById("quoteList");
    list.innerHTML = "";

    quotes.forEach((quote, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${quote}</span>
        <button class="delete-btn" onclick="deleteQuote(${index})">Delete</button>
      `;
      list.appendChild(li);
    });
  }

  function addQuote() {
    const input = document.getElementById("quoteInput");
    const quote = input.value.trim();

    if (!quote) return;

    const quotes = JSON.parse(localStorage.getItem("quotes")) || [];
    quotes.push(quote);
    localStorage.setItem("quotes", JSON.stringify(quotes));
    input.value = "";
    loadQuotes();
  }

  function deleteQuote(index) {
    const quotes = JSON.parse(localStorage.getItem("quotes")) || [];
    quotes.splice(index, 1);
    localStorage.setItem("quotes", JSON.stringify(quotes));
    loadQuotes();
  }