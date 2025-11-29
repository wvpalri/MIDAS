let menuItems = [
  {
      id: 1,
    img: "img/image 14.png",
    name: "Хачапури по-аджарски",
    weight: "430 г",
    desc: "Хачапури «Лодочка» с начинкой из расплавленного сыра сулугуни, яйца и масла.",
    price: 470
  },
  {
      id: 2,
    img: "img/image 15.png",
    name: "Хинкали традиционные (6 шт)",
    weight: "350 г",
    desc: "Пряные хинкали с начинкой из ароматной баранины со специями.",
    price: 620
  },
  {
      id: 3,
    img: "img/image 16.png",
    name: "Хинкали жаренные (6 шт)",
    weight: "350 г",
    desc: "Обжаренные хинкали с мясной начинкой и грузинскими специями.",
    price: 650
  },
  {
      id: 4,
    img: "img/image 16 (1).png",
    name: "Ланч низкокалорийный",
    weight: "450 г",
    desc: "Греческий йогурт с ягодами, 3 хинкали традиционных, салат Цезарь, пирожки с уткой и морс.",
    price: 1435
  },
  {
      id: 5,
    img: "img/image 14 (1).png",
    name: "Хачапури по-мегрельски",
    weight: "430 г",
    desc: "Невероятно ароматная лепёшка с сыром сулугуни внутри и снаружи.",
    price: 490
  },
  {
      id: 6,
    img: "img/image 16 (2).png",
    name: "Котлета с картофелем по-деревенски",
    weight: "350 г",
    desc: "По семейному рецепту: нежнейшее рубленое мясо с картофелем и зеленью.",
    price: 410
  },
  {
      id: 7,
    img: "img/syp.png",
    name: "Хинкали традиционные (6шт)",
    weight: "350 г",
    desc: "Пряные хинкали с начинкой из ароматной баранины со специями.",
    price: 495
  },
  {
      id: 8,
    img: "img/chebyrek.png",
    name: "Хачапури по-мегрельски",
    weight: "430 г",
    desc: "Невероятно ароматная лепёшка с сыром сулугуни внутри и снаружи",
    price: 490
  },
  {
      id: 9,
    img: "img/xachapyri.png",
    name: "Хачапури по-аджарски",
    weight: "430 г",
    desc: "Хачапури <Лодочка> с начинкой из расплавленного сыра сулугуни, яйца и масла.",
    price: 470
  },
  {
      id: 10,
    img: "img/image 16 (3).png",
    name: "Котлета с картофелем по-деревенски",
    weight: "350 г",
    desc: "По семейному рецепту: нежнейшее рубленное мясо с экологически чистыми ферме...",
    price: 430
  },
  {
      id: 11,
    img: "img/хинкали.png",
    name: "Хинкали жаренные (6шт)",
    weight: "350 г",
    desc: "Пряные хинкали с начинкой из ароматной баранины со специями.",
    price: 520
  },
  {
      id: 12,
    img: "img/sdafshjgk.png",
    name: "Ланч низкокалорийный",
    weight: "450 г",
    desc: "Греческий йогурт с ягодами, 3 хинкали традиционных, салат цезарь, пирожки с уткой, морс",
    price: 1148
  }
];

document.addEventListener('DOMContentLoaded', () => {
    const basketItems = JSON.parse(localStorage.getItem('basket_items'));

    const basketBtn = document.getElementById("header_basket_btn");
    basketBtn.textContent = basketItems.length;

})

const BASKET_ITEMS = [];
const menuContainer = document.getElementById("menu");
const basketBtn = document.getElementById("header_basket_btn");

    menuItems.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("menu-item");

        const button = document.createElement("button");
        button.addEventListener("click", () => {
      addItem(item);
  })
    button.innerHTML = "<img src=\"./img/Vector (2).svg\" alt=\"Добавить в корзину\" style=\"width:20px; height:20px;\">";


  card.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p class="weight">${item.weight}</p>
    <p class="desc">${item.desc}</p>
    <div class="price">
      <span>${item.price} ₽</span>
    </div>
  `;
    card.appendChild(button);

  menuContainer.appendChild(card);
});
  
function addItem(food) {
    const newItem = {
        ...food,
        count: 1
    }
    BASKET_ITEMS.push(newItem);

    localStorage.setItem("basket_items", JSON.stringify(BASKET_ITEMS));
    const basketItems = JSON.parse(localStorage.getItem("basket_items"));
    basketBtn.textContent = basketItems.length;
}









