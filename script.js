const products = [];

for (let i = 1; i <= 30; i++) {
    products.push({
        name: "Produk Digital " + i,
        desc: "Produk digital berkualitas tinggi untuk kebutuhan online",
        image: `https://picsum.photos/300/200?random=${i}`,
        link: "https://example.com"
    });
}

const container = document.getElementById("product-container");
const searchInput = document.getElementById("search");

// MODAL
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalLink = document.getElementById("modal-link");
const closeBtn = document.getElementById("close");

// DISPLAY
function displayProducts(data) {
    container.innerHTML = "";

    data.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <button>Detail</button>
        `;

        card.querySelector("button").onclick = () => {
            modal.style.display = "block";
            modalTitle.innerText = p.name;
            modalDesc.innerText = p.desc;
            modalLink.href = p.link;
        };

        container.appendChild(card);
    });
}

// SEARCH
searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(keyword)
    );
    displayProducts(filtered);
});

// CLOSE MODAL
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
};

// INIT
displayProducts(products);
