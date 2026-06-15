import { products } from "../data/products.js";

export default function detailsPage(id){

const product = products.find(
p => p.id == id
);

if(!product){

return "<h2>Product Not Found</h2>";
}

return `

<h1>${product.name}</h1>

<p>Price: ${product.price}</p>

<p>Category: ${product.category}</p>

<a href="#/products">Back</a>

`;
}