const products = [

{
    name: "Laptop",
    price: "₹55,000",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
},

{
    name: "Smartphone",
    price: "₹30,000",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
},

{
    name: "Headphones",
    price: "₹2,500",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
},

{
    name: "Smart Watch",
    price: "₹5,000",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
}

];

let cart=0;

const productContainer=document.getElementById("productContainer");

const cartCount=document.getElementById("cartCount");

const searchInput=document.getElementById("searchInput");

function displayProducts(list){

if(!productContainer) return;

productContainer.innerHTML="";

list.forEach(product=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`
<img src="${product.image}">
<h3>${product.name}</h3>
<p>${product.price}</p>
<button>Add to Cart</button>
`;

card.querySelector("button").onclick=()=>{

cart++;

if(cartCount){

cartCount.textContent=cart;

}

alert(product.name+" added to cart!");

};

productContainer.appendChild(card);

});

}

displayProducts(products);

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value=searchInput.value.toLowerCase();

const filtered=products.filter(product=>

product.name.toLowerCase().includes(value)

);

displayProducts(filtered);

});

}