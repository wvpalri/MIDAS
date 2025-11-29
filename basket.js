document.addEventListener('DOMContentLoaded', () => {
    const basketItems = JSON.parse(localStorage.getItem('basket_items'));

    const basketBtn = document.getElementById("header_basket_btn");
    const basketListContainer = document.querySelector(".basket-list");
    const fullPrice = document.querySelector("#full-price span")
    basketBtn.textContent = basketItems.length;

    console.log(basketItems);
    const allprice = basketItems.map((item) => item.price * item.count)
    const full = allprice.reduce((sum, n) => sum + n, 0);
    fullPrice.innerHTML = full;

    function loadItems() {
        basketItems.forEach((item) => {
            const basketDiv = document.createElement("div");
            basketDiv.classList.add("basket-item");
            const incrementButton = document.createElement("button");
            const decrementButton = document.createElement("button");
            incrementButton.textContent = "+";
            decrementButton.textContent = "-";

            incrementButton.onclick = function () {
                const updatedItems = basketItems.map((basketItem) => {
                    if (item.id === basketItem.id) {
                        return {
                            ...basketItem,
                            count: basketItem.count + 1,
                        }
                    }
                    return basketItem;
                });
                localStorage.setItem("basket_items", JSON.stringify(updatedItems));
                window.location.reload();
            }

            decrementButton.onclick = function () {
                if (item.count === 1) {
                    const updatedItems = basketItems.filter((basketItem) => basketItem.id !== item.id);
                    localStorage.setItem("basket_items", JSON.stringify(updatedItems));
                    window.location.reload();
                    return;
                }
                const updatedItems = basketItems.map((basketItem) => {
                    if (item.id === basketItem.id) {
                        return {
                            ...basketItem,
                            count: basketItem.count - 1,
                        }
                    }
                    return basketItem;
                });
                localStorage.setItem("basket_items", JSON.stringify(updatedItems));
                window.location.reload();
            }

            const itemCount = document.createElement("span");
            itemCount.textContent = item.count;
            const basketActions = document.createElement("div");
            basketActions.appendChild(decrementButton);
            basketActions.appendChild(itemCount);
            basketActions.appendChild(incrementButton);

            const totalPriceElem = document.createElement("div");
            totalPriceElem.textContent = `${Number(item.count) * Number(item.price)} ₽`;

            const deleteItemBtn = document.createElement("button");
            deleteItemBtn.textContent = "X";
            deleteItemBtn.style.color = "white";
            deleteItemBtn.style.backgroundColor = "red";
            deleteItemBtn.onclick = function () {
                const updatedItems = basketItems.filter((basketItem) => basketItem.id !== item.id);
                localStorage.setItem("basket_items", JSON.stringify(updatedItems));
                window.location.reload();
            }

            basketDiv.innerHTML = `
                <img src="${item.img}" alt="food" width="100" height="100">
                <div>
                    <h4 style="margin-bottom: 10px">${item.name}</h4>
                    <p>${item.desc}</p>
                </div>
            `
            basketDiv.appendChild(basketActions);
            basketDiv.appendChild(totalPriceElem);
            basketDiv.appendChild(deleteItemBtn);

            basketListContainer.appendChild(basketDiv);
        })
    }

    loadItems();
})


