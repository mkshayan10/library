document.getElementById("add-book-form").addEventListener("submit", async function(e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const price = document.getElementById("price").value;
  const img = document.getElementById("img").value;
  const status = document.getElementById("status");

  try {
    const res = await fetch("http://localhost:3003/addbooks", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ title, author, price, img })
    });

    if (res.status === 200) {
      status.innerText = ` Book "${title}" added successfully!`;
      status.style.color = "green";
      document.getElementById("add-book-form").reset();
    } else {
      status.innerText = " Failed to add book.";
      status.style.color = "red";
    }
  } catch (err) {
    console.error(err);
    status.innerText = " Error connecting to server.";
    status.style.color = "red";
  }
});
