// const { createElement } = require("react");

const main = document.querySelector('#main')

const divParent = main.firstElementChild;

const divChild = divParent.firstElementChild;

const sectionFirst = divChild.firstElementChild;

const h2 = sectionFirst.firstElementChild;

const divGrandChild = h2.nextElementSibling;

const products = divGrandChild.children;
// console.log(products);

// const products = main.firstElementChild.firstElementChild
//                 .firstElementChild.firstElementChild.nextElementSibling;

const cart = main.firstElementChild.firstElementChild.firstElementChild.nextElementSibling.firstElementChild.firstElementChild.nextElementSibling;
// console.log(cart);

const productArray = Array.from(products);

productArray.forEach((p) => {
    const button = p.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling;
    const productData = p.firstElementChild.nextElementSibling.firstElementChild.firstElementChild;
    const priceData = p.firstElementChild.nextElementSibling.firstElementChild.nextElementSibling.firstElementChild;
    console.log(productData);
    button.addEventListener('click', () => {
        console.log('aray ko');

        const addToCart = document.createElement('h1');
        const price = document.createElement('h3');
        addToCart.innerText = productData.innerText;
        price.innerText = priceData.innerText;
        cart.appendChild(addToCart);
        cart.appendChild(price);
    })
});








