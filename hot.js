let hoteat = [
    {
        id: 1,
    img: "./img/kotleta.png",
    name: "Котлета с картофелем по-деревенски",
    weight: "350г",
    desc: "По семейному рецепту: нежнейшее рубленное мясо с экологически чистыми ферме...",
    price: 430,
    },
    {
        id:2,
        img: "./img/горяч блюда.png",
    name: "Оджахури из телятины",
    weight: "450г",
    desc: "Невероятно ароматная лепёшка с сыром сулугуни внутри и снаружи",
    price: 490,
    },
    {
         id:3,
        img: "./img/долма.png",
    name: "долма",
    weight: "350г",
    desc: "Невероятно ароматная начинка из рубленого мяса и свежей зелени, завернутая в виноградные листья, ...",
    price: 430,
    },
    {
         id:4,
        img: "./img/ЧИХОХЛ.png",
    name: "Чихохбили",
    weight: "350г",
    desc: "Невероятно ароматная начинка из рубленого мяса и свежей зелени, завернутая в виноградные листья, ...",
    price: 490,

    },
    {
        id:5,
        img: "./img/лобио.png",
    name: "Лобио по-имеретински",
    weight: "430г",
    desc: "Невероятно ароматная лепёшка с сыром сулугуни внутри и снаружи",
    price: 490,

    },
     {
        id:6,
        img: "./img/стейк из лосося.png",
    name: "стейк из лосося с овощями",
    weight: "430г",
    desc: "Невероятно ароматная лепёшка с сыром сулугуни внутри и снаружи",
    price: 490,
     },
     
    ] 

    const menuContainer = document.querySelector('.menu-container'); 
hoteat.forEach(item => {
    const itemHTML = `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p class="weight">${item.weight}</p>
            <p class="desc">${item.desc}</p>
            <div class="price">
                <span class="new-price">${item.price} ₽</span>
                
                <button class="add-to-cart-btn" style="width: 40px; height: 40px; padding: 0; display: flex; justify-content: center; align-items: center;">
                    <img src="img/Vector (2).svg" alt="Корзина" style="width: 20px; height: 20px;">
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






















