let coole =[
    {
        id:1,
        img:"img/лаваш закуска.jpg",
        name:"лаваша с курицей и плавленым сыром",
        weight:"350г",
        desc: "Закуска из лаваша с курицей и плавленым сыром готовится очень быстро, продукты самые",
        price: 200, 
    },
    {
        id:2,
        img:"img/печень закус.jpg",
        name:"Печёночные блинные рулетики",
        weight:"300г",
        desc:"Печёночные блинные рулетики с начинкой из моркови и плавленого сыра",
        price:300,
    },
    {
        id:3,
        img:"img/помидор с сыром завкуска.jpg",
        name:"Помидорки с сыром",
        weight:"230г",
        desc:"Помидоры с сыром – яркая, вкусная, быстрая закуска из помидоров с сыром моцарелла ",
        price:330,
    },
    {
         id:4,
        img:"img/рафаелки закуска.jpg",
        name:"Закуска-Рафаэлки",
        weight:"320г",
        desc:"Закуска Рафаэлло - вкусное и красивое блюдо из яиц, сыра и чеснока - обязательно порадует ваших гостей.)",
        price:360,
    },
    {
         id:5,
        img:"img/свекла закуска.jpg",
        name:"Яйца, фаршированные свеклой и сельдью",
        weight:"230г",
        desc:"Белые половинки яиц, наполненные яркой свекольной начинкой, украсят своим эффектным ",
        price:340,
    },
    {
         id:6,
        img:"img/тарталетки закуска.jpg",
        name:"Тарталетки с сыром и помидорами",
        weight:"240г",
        desc:"Простая в приготовлении, очень вкусная и симпатичная закуска - тарталетки с сырной начинкой, ",
        price:380,
    },


]

const menuContainer= document.querySelector('.menu-container');


coole.forEach(item => {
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