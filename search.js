const pages = [
  {
    title: "Evil Twin Attack",
    url: "post1.html",
    keywords: "evil twin wifi attack hacking"
  },
  {
    title: "ARP Spoofing",
    url: "post2.html",
    keywords: "arp spoofing network attack kali"
  },
  {
    title: "Cybersecurity Skills",
    url: "index.html",
    keywords: "linux networking kali security"
  }
];

function searchSite() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "";

  if (input.trim() === "") return;

  let results = pages.filter(page =>
    page.title.toLowerCase().includes(input) ||
    page.keywords.toLowerCase().includes(input)
  );

  if (results.length === 0) {
    resultsDiv.innerHTML = "<p>No results found</p>";
    return;
  }

  results.forEach(page => {
    let div = document.createElement("div");
    div.innerHTML = `<a href="${page.url}">${page.title}</a>`;
    resultsDiv.appendChild(div);
  });
}