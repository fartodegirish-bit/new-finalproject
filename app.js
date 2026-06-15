import homePage from "./pages/home.js";
import productsPage from "./pages/products.js";
import detailsPage from "./pages/details.js";

const app = document.getElementById("app");

function router(){

const hash = location.hash;

if(hash === "" || hash === "#/"){

app.innerHTML = homePage();
return;
}

if(hash === "#/products"){

app.innerHTML = productsPage();
return;
}

if(hash.startsWith("#/product/")){

const id = hash.split("/")[2];

app.innerHTML = detailsPage(id);

return;
}

app.innerHTML = "<h2>Page Not Found</h2>";
}

window.addEventListener("hashchange", router);

router();