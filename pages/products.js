import { products } from "../data/products.js";

export default function productsPage(){

let html = `
<h1>Products</h1>

<input
type="text"
id="search"
placeholder="Search products">

<div class="product-grid">
`;

products.forEach(product => {

html += `

<div class="card">

<h3>${product.name}</h3>

<p>${product.price}</p>

<a href="#/product/${product.id}">
View Details
</a>

</div>
`;

});

html += "</div>";

return html;
}