let hinkal =[
    {
        id:1,
        img:"./img/чеченский хинкал.webp",
        name:"чеченский хинкал",
        weight:"350г",
        desc: "чеченское национальное блюдо, которое приготавливается из курятины, баранины или говядины на косточке.",
        price: 500,
    },
    {
       id:2,
        img:"./img/syp hinkal.jpg",
        name:"суп хинкал",
        weight:"230г",
        desc: "Суп хинкал - это блюдо дагестанской кухни. Представляет собой бульон с мясом и с тестяными клецками. Существует несколь",
        price: 300,
    },
    {
      id:3,
      img:"img/sladkui hinkal.jpeg" ,
      name: "сладкий хинкал",
      weight:"300г",
      desc:"Это блюдо — символ Дагестана, его коварство и любовь, гордость и предубеждение, слон и моська. Все потому, что хинкал — не просто мясо, тесто, соус и бульон",
      price:450,
    },
    {
        id:4,
        img:"img/kymukski hinkal.jpg",
        name:"кумыкский хинкал",
        weight:"300г",
        desc:"Кумыкский хинкал формируется в виде квадратиков из тонкого теста. Подаётся с мясом.",
        price:400,
    },
    {
        id:5,
        img:"img/darginski hinkal.png",
        name:"даргинский хинкал",
        weight:"250г",
        desc:"Даргинский хинкал, или слоеный хинкал, готовится из обычного теста. Его раскатывают тонко,",
        price:300,

    },
    {
        id:6,
        img:"img/avarskui hinkal.jpg",
        name:"аварский хинкал",
        weight:"300г",
        desc:"Аварский хинкал - это визитная карточка национальной дагестанской кухни",
        price:250,
    }

]

 const menuContainer = document.querySelector('.menu-container');


hinkal.forEach(item => {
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