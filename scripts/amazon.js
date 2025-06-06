import{cart, addToCart, saveToStorage, calculateCartQuantity} from '../data/cart.js';  // import is used to import all the variables we are using from another file.
import{products, loadProducts} from '../data/products.js';

loadProducts(renderProductsGrid);

function renderProductsGrid(){
    let productsHTML = ' ';

    products.forEach((products)=>{
            productsHTML += `<div class="product-container">
            <div class="product-image-container">
              <img class="product-image"
                src="${products.image}">
            </div>

            <div class="product-name limit-text-to-2-lines">
              ${products.name}
            </div>

            <div class="product-rating-container">
              <img class="product-rating-stars"
                src="${products.getStarsUrl()}">
              <div class="product-rating-count link-primary">
                ${products.rating.count}
              </div>
            </div>

            <div class="product-price">
              ${products.getPrice()}
            </div>

            <div class="product-quantity-container">
              <select class="js-quantity-selector-${products.id}">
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

            <div>
              ${products.extraInfoHtml()}
            </div>

            <div class="product-spacer"></div>

            <div class="added-to-cart js-added-message-${products.id}">
              <img src="images/icons/checkmark.png">
              Added
            </div>

            <button class="add-to-cart-button button-primary js-add-to-cart" 
            data-product-id="${products.id}">
              Add to Cart
            </button>
            </div>`
          });
          
          function updateQuantity(){
              const cartQuantity= calculateCartQuantity();
              document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
              saveToStorage();
          };

          document.querySelector('.js-products-grid')
            .innerHTML = productsHTML;
          
          document.querySelectorAll('.js-add-to-cart')
            .forEach(button =>{
              button.addEventListener('click', ()=>{
                // const productId = button.dataset.productId;
                const {productId} = button.dataset;

                addToCart(productId);
                updateQuantity();
                let addedMessageElem=document.querySelector(`.js-added-message-${productId}`);
                addedMessageElem.classList.add('added-message');

                let timeoutId;
                timeoutId = setTimeout(()=>{
                  addedMessageElem.classList.remove('added-message');
                },2000);
                if(timeoutId){
                  clearTimeout(timeoutId);
                }
                timeoutId= setTimeout(()=>{
                  addedMessageElem.classList.remove('added-message');
                },1000);
                
              });

            });
      }
      
      
      