const list = document.querySelector('ul');

const buttonShowAll = document.querySelector('.show-all');
const buttonMapAll = document.querySelector('.map-all');
const buttonSumAll = document.querySelector('.sum-all');
const buttonFilterAll = document.querySelector('.filter-all');


function showAll(productsArray) {

    let myLi = '';

    productsArray.forEach((product) => {
        myLi +=
            `
            <li>
                <img src=${product.src} alt=${product.name}>
                <p>${product.name}</p>
                <p class="item-price">R$ ${product.price.toFixed(2)}</p>
            </li>
            `

    });

    list.innerHTML = myLi;
}

function mapAllItems() {
    const newPrice = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9, // 10% de desconto

    }));
    showAll(newPrice);
}

function sumAllItems() {
    const totalPrice = menuOptions.reduce((acc, current) => acc + current.price, 0);
    list.innerHTML = `
            <li>
                <p>Valor Total: R$ ${totalPrice.toFixed(2)}</p>
            </li>
            `
       
}

function filterAllItems() {
    const veganProducts = menuOptions.filter((product) => product.vegan);
    showAll(veganProducts);
}

buttonShowAll.addEventListener('click', () => showAll(menuOptions));
buttonMapAll.addEventListener('click', mapAllItems);
buttonSumAll.addEventListener('click', sumAllItems);
buttonFilterAll.addEventListener('click', filterAllItems);
