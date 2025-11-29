let salat =[
    {
        id:1,
         img:"img/эноки салат.jpg",
         name:"Эноки в сладко-остром соусе",
         weight:"210г",
         desc:"Жареные грибы эноки под остро-сладким соусом",
         price: 390,
    },
     {
        id:2,
         img:"img/ширин салат.jpg",
         name:"салат ширин",
         weight:"350г",
         desc:" Кусочки хрустящего баклажана обжаренного до золотистой корочки, со свежими томатами черри и свежей кинзой, заправленные сладко-острым соусо",
         price: 460,
    },
     {
        id:3,
         img:"img/шакарап салат.jpg",
         name:"шакарап",
         weight:"220г",
         desc:"Сочные томаты с маринованным луком шакарап",
         price: 320,
    },
     {
        id:4,
         img:"img/свекольный салат.jpg",
         name:"Свекольный с рукколой",
         weight:"350г",
         desc:"Сочный салат из отварной свеклы и сочного апельсина с нежным сыром фетакса, свежими томатами черри и пряной рукколой. Заправлен греческим соусом,",
         price: 390,
    },
     {
        id:5,
         img:"img/греческий салат.png",
         name:"греческий салат",
         weight:"370г",
         desc:"Свежие листья салата с томатами черри и огурцами с добавлением сыра Фетакса и оливок, заправленные соусом",
         price: 460,
    },
     {
        id:6,
         img:"img/броколи салат.jpg",
         name:"Брокколи под кунжутным соусом",
         weight:"250г",
         desc:"Яркий салат из брокколи, под кунжутным соусом, украшается тыквенными семечками",
         price: 400,
    },
]

const menuContainer= document.querySelector('.menu-container');


salat.forEach(item => {
    const itemHTML= `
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

    menuContainer.insertAdjacentHTML('beforeend', itemHTML)
})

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