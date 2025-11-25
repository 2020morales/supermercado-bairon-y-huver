const products = [
    // Vegetables & Fruits (Verduras)
    { id: 1, name: "Red Onion 1 KG", price: 89.99, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/765/765544.png" },
    { id: 2, name: "Fresh Tomato 500g", price: 39.99, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/1202/1202125.png" },
    { id: 3, name: "Potato 1 KG", price: 79.99, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/765/765560.png" },
    { id: 4, name: "Carrot Bundle", price: 55.00, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/2909/2909763.png" },
    { id: 5, name: "Broccoli Head", price: 65.00, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/2346/2346967.png" },
    { id: 6, name: "Banana Bunch", price: 45.00, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/2909/2909761.png" },
    { id: 7, name: "Green Apple", price: 30.00, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/415/415733.png" },
    { id: 8, name: "Avocado", price: 90.00, category: "veg", image: "https://cdn-icons-png.flaticon.com/512/415/415694.png" },

    // Meats (Carnes)
    { id: 10, name: "Beef Steak 1kg", price: 450.00, category: "meat", image: "https://cdn-icons-png.flaticon.com/512/3143/3143643.png" },
    { id: 11, name: "Chicken Breast 1kg", price: 220.00, category: "meat", image: "https://cdn-icons-png.flaticon.com/512/1041/1041355.png" },
    { id: 12, name: "Pork Chops 500g", price: 180.00, category: "meat", image: "https://cdn-icons-png.flaticon.com/512/3050/3050158.png" },
    { id: 13, name: "Fresh Salmon 500g", price: 350.00, category: "meat", image: "https://cdn-icons-png.flaticon.com/512/2224/2224115.png" },
    { id: 14, name: "Ground Beef 500g", price: 190.00, category: "meat", image: "https://cdn-icons-png.flaticon.com/512/6065/6065488.png" },
    { id: 15, name: "Sausages Pack", price: 120.00, category: "meat", image: "https://cdn-icons-png.flaticon.com/512/3050/3050162.png" },

    // Dairy & Pantry (Lacteos)
    { id: 20, name: "Whole Milk 1L", price: 15.00, category: "dairy", image: "https://cdn-icons-png.flaticon.com/512/2405/2405451.png" },
    { id: 21, name: "Cheddar Cheese", price: 45.00, category: "dairy", image: "https://cdn-icons-png.flaticon.com/512/819/819827.png" },
    { id: 22, name: "Farm Eggs (12)", price: 25.00, category: "dairy", image: "https://cdn-icons-png.flaticon.com/512/837/837560.png" },
    { id: 23, name: "Salted Butter", price: 30.00, category: "dairy", image: "https://cdn-icons-png.flaticon.com/512/837/837552.png" },
    { id: 24, name: "Yogurt Cup", price: 12.00, category: "dairy", image: "https://cdn-icons-png.flaticon.com/512/3050/3050239.png" },
    { id: 25, name: "White Bread", price: 20.00, category: "dairy", image: "https://cdn-icons-png.flaticon.com/512/2224/2224256.png" },

    // Snacks (Mecato)
    { id: 30, name: "Potato Chips", price: 15.00, category: "snack", image: "https://cdn-icons-png.flaticon.com/512/2553/2553691.png" },
    { id: 31, name: "Chocolate Bar", price: 10.00, category: "snack", image: "https://cdn-icons-png.flaticon.com/512/2553/2553645.png" },
    { id: 32, name: "Cookies Pack", price: 25.00, category: "snack", image: "https://cdn-icons-png.flaticon.com/512/541/541732.png" },
    { id: 33, name: "Popcorn", price: 18.00, category: "snack", image: "https://cdn-icons-png.flaticon.com/512/2553/2553629.png" },
    { id: 34, name: "Gummy Bears", price: 12.00, category: "snack", image: "https://cdn-icons-png.flaticon.com/512/2553/2553591.png" },

    // Beverages (Bebidas)
    { id: 40, name: "Cola Soda 1.5L", price: 25.00, category: "drink", image: "https://cdn-icons-png.flaticon.com/512/2405/2405597.png" },
    { id: 41, name: "Orange Juice", price: 30.00, category: "drink", image: "https://cdn-icons-png.flaticon.com/512/2442/2442019.png" },
    { id: 42, name: "Water Bottle", price: 10.00, category: "drink", image: "https://cdn-icons-png.flaticon.com/512/824/824239.png" },
    { id: 43, name: "Energy Drink", price: 35.00, category: "drink", image: "https://cdn-icons-png.flaticon.com/512/2405/2405479.png" },
    { id: 44, name: "Iced Tea", price: 22.00, category: "drink", image: "https://cdn-icons-png.flaticon.com/512/2442/2442037.png" },

    // Cleaning (Limpieza)
    { id: 50, name: "Dish Soap", price: 25.00, category: "clean", image: "https://cdn-icons-png.flaticon.com/512/2373/2373434.png" },
    { id: 51, name: "Laundry Detergent", price: 60.00, category: "clean", image: "https://cdn-icons-png.flaticon.com/512/2373/2373384.png" },
    { id: 52, name: "Sponge Pack", price: 10.00, category: "clean", image: "https://cdn-icons-png.flaticon.com/512/2373/2373408.png" },
    { id: 53, name: "Glass Cleaner", price: 30.00, category: "clean", image: "https://cdn-icons-png.flaticon.com/512/2373/2373418.png" },
    { id: 54, name: "Paper Towels", price: 20.00, category: "clean", image: "https://cdn-icons-png.flaticon.com/512/2558/2558988.png" },

    // Pet Food (Mascotas)
    { id: 60, name: "Dog Food 2kg", price: 120.00, category: "pet", image: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
    { id: 61, name: "Cat Food 1kg", price: 90.00, category: "pet", image: "https://cdn-icons-png.flaticon.com/512/616/616430.png" },
    { id: 62, name: "Dog Bone Treat", price: 45.00, category: "pet", image: "https://cdn-icons-png.flaticon.com/512/1024/1024548.png" },
    { id: 63, name: "Cat Toy Mouse", price: 30.00, category: "pet", image: "https://cdn-icons-png.flaticon.com/512/3069/3069186.png" },

    // Liquors (Licores)
    { id: 70, name: "Premium Beer 6-Pack", price: 45.00, category: "liquor", image: "https://cdn-icons-png.flaticon.com/512/931/931949.png" },
    { id: 71, name: "Red Wine Bottle", price: 85.00, category: "liquor", image: "https://cdn-icons-png.flaticon.com/512/920/920582.png" },
    { id: 72, name: "Whisky Bottle", price: 150.00, category: "liquor", image: "https://cdn-icons-png.flaticon.com/512/920/920605.png" },
    { id: 73, name: "Vodka Bottle", price: 110.00, category: "liquor", image: "https://cdn-icons-png.flaticon.com/512/920/920541.png" }
];

document.addEventListener("DOMContentLoaded", () => {
    renderCategorySections();
});

function renderCategorySections() {
    const container = document.getElementById("product-container");
    if (!container) return;
    container.innerHTML = "";
    container.className = "flex flex-col gap-10";

    const categories = [
        { id: "veg", name: "Vegetables & Fruits" },
        { id: "meat", name: "Meats" },
        { id: "dairy", name: "Dairy & Pantry" },
        { id: "snack", name: "Snacks" },
        { id: "drink", name: "Beverages" },
        { id: "liquor", name: "Liquors & Spirits" },
        { id: "pet", name: "Pet Food" },
        { id: "clean", name: "Cleaning Supplies" }
    ];

    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');

    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const filteredProducts = products.filter(p => p.name.toLowerCase().includes(query));

        const section = document.createElement("div");
        section.className = "w-full";

        const header = document.createElement("h2");
        header.className = "text-3xl font-bold text-green-700 mb-6 border-b-2 border-green-200 pb-2 font-sora";
        header.innerText = `Search Results for "${searchQuery}"`;
        section.appendChild(header);

        if (filteredProducts.length === 0) {
            const noResults = document.createElement("p");
            noResults.className = "text-center text-xl text-gray-500 mt-10";
            noResults.innerText = "No products found matching your search.";
            section.appendChild(noResults);
        } else {
            const grid = document.createElement("div");
            grid.className = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6";

            filteredProducts.forEach(p => {
                const card = document.createElement("div");
                card.className = "card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300";
                card.innerHTML = `
                    <figure class="px-10 pt-10 h-48 flex items-center justify-center bg-[#EFEBE3]">
                        <img src="${p.image}" alt="${p.name}" class="rounded-xl h-32 object-contain" onerror="this.src='https://cdn-icons-png.flaticon.com/512/1147/1147805.png'" />
                    </figure>
                    <div class="card-body items-center text-center p-4">
                        <h2 class="card-title text-sm lg:text-base font-bold">${p.name}</h2>
                        <p class="text-green-600 font-bold text-lg">$${p.price.toFixed(2)}</p>
                        <p class="font-barcode text-4xl text-black opacity-70 mt-1">*${p.id}*</p>
                        <div class="card-actions mt-2">
                            <button onclick="addToCart('${p.name}', ${p.price})" class="btn btn-primary btn-sm text-white">Add to Cart</button>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
            section.appendChild(grid);
        }
        container.appendChild(section);
        return; // Stop here, don't render categories
    }

    categories.forEach(cat => {
        const catProducts = products.filter(p => p.category === cat.id);

        if (catProducts.length > 0) {
            const section = document.createElement("div");
            section.id = cat.id;
            section.className = "w-full";

            const header = document.createElement("h2");
            header.className = "text-3xl font-bold text-green-700 mb-6 border-b-2 border-green-200 pb-2 font-sora";
            header.innerText = cat.name;
            section.appendChild(header);

            const grid = document.createElement("div");
            grid.className = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6";

            catProducts.forEach(p => {
                const card = document.createElement("div");
                card.className = "card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300";
                card.innerHTML = `
                    <figure class="px-10 pt-10 h-48 flex items-center justify-center bg-[#EFEBE3]">
                        <img src="${p.image}" alt="${p.name}" class="rounded-xl h-32 object-contain" onerror="this.src='https://cdn-icons-png.flaticon.com/512/1147/1147805.png'" />
                    </figure>
                    <div class="card-body items-center text-center p-4">
                        <h2 class="card-title text-sm lg:text-base font-bold">${p.name}</h2>
                        <p class="text-green-600 font-bold text-lg">$${p.price.toFixed(2)}</p>
                        <p class="font-barcode text-4xl text-black opacity-70 mt-1">*${p.id}*</p>
                        <div class="card-actions mt-2">
                            <button onclick="addToCart('${p.name}', ${p.price})" class="btn btn-primary btn-sm text-white">Add to Cart</button>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });

            section.appendChild(grid);
            container.appendChild(section);
        }
    });
}

