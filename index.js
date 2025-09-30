const products = [
    {
        id:1,
        title: "Мужские Кроссовки Nike Blazer Mid Suede",
        price: 40000,
        imgUrl: "assets/products/sneaker1.jpg"
    },

    {
        id:2,
        title: "Мужские Кроссовки Nike Air Max 270",
        price: 70000,
        imgUrl: "assets/products/sneaker2.jpg"
    },

    {
        id:3,
        title: "Мужские Кроссовки Nike Blazer Mid Suede",
        price: 30000,
        imgUrl: "assets/products/sneaker3.jpg"
    },

    {
        id:4,
        title: "Кроссовки Puma X Aka Boku Future Rider",
        price: 25000,
        imgUrl: "assets/products/sneaker4.jpg"
    },

    {
        id:5,
        title: "Мужские Кроссовки Under Armour Curry 8",
        price: 15000,
        imgUrl: "assets/products/sneaker5.jpg"
    },

    {
        id:6,
        title: "Мужские Кроссовки Nike Kyrie 7",
        price: 40000,
        imgUrl: "assets/products/sneaker6.jpg"
    },

    {
        id:7,
        title: "Мужские Кроссовки Jordan Air Jordan 11",
        price: 45000,
        imgUrl: "assets/products/sneaker7.jpg"
    },

    {
        id:8,
        title: "Мужские Кроссовки Nike LeBron XVIII",
        price: 24000,
        imgUrl: "assets/products/sneaker8.jpg"
    },

    {
        id:9,
        title: "Мужские Кроссовки Nike Lebron XVIII Low",
        price: 21000,
        imgUrl: "assets/products/sneaker9.jpg"
    },

    {
        id:10,
        title: "Мужские Кроссовки Nike Blazer Mid Suede",
        price: 31000,
        imgUrl: "assets/products/sneaker10.png"
    },

    {
        id:11,
        title: "Кроссовки Puma X Aka Boku Future Rider",
        price: 33000,
        imgUrl: "assets/products/sneaker11.png"
    },

    {
        id:12,
        title: "Мужские Кроссовки Nike Kyrie Flytrap IV",
        price: 29000,
        imgUrl: "assets/products/sneaker12.jpg"
    },
]


// products.forEach((item) => {
//     console.log(item.title)
// 
// })


// document.querySelector(".products").textContent = 'чотам'
//document.querySelector(".products").innerHTML = '<h1>чотам</h1>'

const cards = document.querySelector('.cards')

products.forEach((item) => {
    const card = `
        <div class="card border border-gray-200 p-5 flex flex-col w-[250px] rounded-2xl gap-4">
            <img class="absolute" src="assets/unliked.svg" alt="liked">
            <img class="w-[200px] mx-auto" src="${item.imgUrl}" alt="${item.title}">
            <p class="font-[700] text-sm">${item.title}</p>
            <div class="flex items-center justify-between">
                <div>
                    <span class="font-bold text-gray-300">ЦЕНА:</span>
                    <p class="font-bold">${item.price} тг</p>
                </div>
                <img src="assets/prod-disabled.svg" alt="prod-disabled">
            </div>
        </div>
    `
    cards.insertAdjacentHTML('beforeend', card)
})