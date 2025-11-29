let sypeat = [
    {
        id: 1,
    img: "./img/tukvenyi syp.webp",
    name: "Тыквенный крем-суп",
    weight: "350г",
    desc: "В холодное время года хочется больше согревающей пищи. Для такого случая отлично подходит тыквенный крем-суп ",
    price: 430,
    },
    {
        id:2,
        img: "./img/tomatnyi syp.webp",
    name: "Томатный куриный суп",
    weight: "450г",
    desc: "Густой и наваристый томатный суп с курицей отдает отчетливыми нотками мексиканской и испанской кухонь.",
    price: 490,
    },
    {
         id:3,
        img: "./img/moloshnyi syp.webp",
    name: "Молочный суп с вермишелью",
    weight: "350г",
    desc: "У большинства молочный суп с вермишелью вызывает приятные детские воспоминания. ",
    price: 430,
    },
    {
         id:4,
        img: "./img/lagman syp.webp",
    name: "Суп Лагман с говядиной",
    weight: "350г",
    desc: "Лагман — густой азиатский суп с лапшой, мясом и овощами. Его легко превратить в первое или второе блюдо,",
    price: 490,

    },
    {
        id:5,
        img: "./img/gorox syp.webp",
    name: "Гороховый суп с колбасой и томатной зажаркой",
    weight: "430г",
    desc: "Если вы приверженец классических блюд, вам наверняка понравится рецепт горохового супа с вареной колбасой и томатами. ",
    price: 490,

    },
     {
        id:6,
        img: "./img/fuoletovui syp.webp",
    name: "Крем-суп из краснокочанной капусты",
    weight: "430г",
    desc: "Достаточно однажды увидеть крем-суп из краснокочанной капусты на фото, чтобы немедленно захотелось его приготовить. ",
    price: 490,
     },
     
    ]
    const menuContainer = document.querySelector('.menu-container');


sypeat.forEach(item => {
    const itemHTML = `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="weight">${item.weight}</p>
            <p class="desc">${item.desc}</p>
            <div class="price">
                <span class="new-price">${item.price} ₽</span>
                
                <button class="add-to-cart-btn">
                    <img src="img/Vector (2).svg" alt="Корзина">
                </button>
                
            </div>
        </div>
    `;

   
    menuContainer.insertAdjacentHTML('beforeend', itemHTML);
});


const LS_KEY = 'basket_items'; 

function loadCartFromLocalStorage() {
    const storedCart = localStorage.getItem(LS_KEY);
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }
}
function saveCartToLocalStorage() {
    localStorage.setItem(LS_KEY, JSON.stringify(cart));
}
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

if (menuContainer) {
    menuContainer.addEventListener('click', (event) => {
        const addButton = event.target.closest('.add-to-cart-btn');
        
        if (addButton) {
            const menuItem = addButton.closest('.menu-item');
            
          
            const itemData = {
              
                id: parseInt(menuItem.dataset.id), 
                name: menuItem.querySelector('h3').textContent.trim(),
                price: parseInt(menuItem.querySelector('.new-price').textContent.replace(' ₽', '').trim()),
             
                img: menuItem.querySelector('img').getAttribute('src'), 
                desc: menuItem.querySelector('.desc').textContent.trim(),
            };

            
            let existingItem = cart.find(item => item.id === itemData.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
               
                cart.push({...itemData, quantity: 1}); 
            }
            
            saveCartToLocalStorage();
            updateCartCount();
        }
    });
}

loadCartFromLocalStorage();
updateCartCount();

   

    