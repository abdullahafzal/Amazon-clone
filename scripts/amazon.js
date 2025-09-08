let productHTML = '';

products.forEach((product) => {

  productHTML += `
          <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.rating.count * 10}">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents/100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id="${product.id}"
          >
            Add to Cart
          </button>
        </div>

  `;
});

document.querySelector('.js-products-grid').innerHTML = productHTML;

const buttons= document.querySelectorAll('.js-add-to-cart');
buttons.forEach((button)=>{
button.addEventListener('click', ()=>{
const productId = button.dataset.productId
const selectValue = Number(document.querySelector('.js-quantity-selector-'+productId).value)

let matchingItem = cartItems.find((item)=>{ 
  return item.id === productId
});


  if(matchingItem){
    matchingItem.quantity+=selectValue;
  }
  else{
    console.log('ELSE')
    cartItems.push({
    id : productId,
    quantity : selectValue
  })
  }
  
  let totalQuantity =0;
  
  cartItems.forEach((item) => {
    totalQuantity+=item.quantity;
  });

  document.querySelector('.js-cart-quantity').innerHTML = totalQuantity;

  
});



});

