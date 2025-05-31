
import{cart,removeFromCart, calculateCartQuantity, updateQuantity, updateDeliveryOption} from '../../data/cart.js'; // named export method
import {deliveryOptions,  getDeliveryOption } from '../../data/deliveryOptions.js';
import{products, getProduct} from '../../data/products.js';
import{formatCurrency} from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; // default export method to expoert external library.
import { renderPaymentSummary } from './paymentSummary.js';
import { renderCheckoutHeader } from './checkoutHeader.js';

export function renderOrderSummary(){
  let cartSummaryHTML = '';

    cart.forEach(cartItem => {
      const productId = cartItem.productId;
      const matchingProduct = getProduct(productId);


      const deliveryOptionId = cartItem.deliveryOptionId;
      const deliveryOption =  getDeliveryOption(deliveryOptionId);
      
      if (!deliveryOption) {
          console.warn(`No delivery option found for id: ${deliveryOptionId}`);
        }
      
      const today = dayjs();
      const deliveryDate = today.add(deliveryOption.deliveryTime,'day');
      const dateString = deliveryDate.format('dddd, MMMM D');

      
      cartSummaryHTML += `
        <div class="cart-item-container js-cart-container js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                  <span>
                    Quantity: <span class="quantity-label js-quantity-${matchingProduct.id}">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update-quantity-link" data-product-id="${matchingProduct.id}">
                    Update
                  </span>

                  <input class="quantity-input js-quantity-input-${matchingProduct.id}" data-product-id = "${matchingProduct.id}">

                  <span class="save-quantity-link link-primary js-save-quantity-link" data-product-id= "${matchingProduct.id}">Save</span>

                  <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                  ${deliveryOptionsHTML (matchingProduct, cartItem)}
              </div>
            </div>
          </div>
        `
    });

    document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

    // function updateCheckoutQuantity(){
    //   const cartQuantity = calculateCartQuantity();
    //   document.querySelector('.js-return-to-home-link').innerHTML= `${cartQuantity} items`;
    // }
    // updateCheckoutQuantity();
    renderCheckoutHeader();
      

    document.querySelectorAll('.js-delete-link')
      .forEach(link =>{
        link.addEventListener('click', ()=>{
          const productId = link.dataset.productId;
          removeFromCart(productId);

          // const container =  document.querySelector(`.js-cart-item-container-${productId}`);
          // console.log(container);

          // container.remove();
          renderCheckoutHeader;
          renderOrderSummary();
          renderPaymentSummary();
        })
      })

      document.querySelectorAll('.js-update-quantity-link')
        .forEach(link =>{
          link.addEventListener('click',()=>{
            const productId = link.dataset.productId;

            const container = document.querySelector(`.js-cart-item-container-${productId}`)
            container.classList.add('is-editing-quantity');
          })
        });

        document.querySelectorAll('.js-save-quantity-link').forEach(link=>{
          link.addEventListener('click',()=>{
            const productId= link.dataset.productId;
            //to take quantity from input box
            const quantityInput= document.querySelector(`.js-quantity-input-${productId}`);
            handleUpdateQuantity(productId,quantityInput);
            renderPaymentSummary();
            
            });
        });
        
        //looping through each quantity input to add enter functionality.
        document.querySelectorAll('.quantity-input').forEach((quantityInput)=>{
          quantityInput.addEventListener('keydown',(event)=>{
            const productId= quantityInput.dataset.productId;
             if(event.key==='Enter'){
              handleUpdateQuantity(productId, quantityInput);
              renderPaymentSummary();
            }
          });
        });

        function handleUpdateQuantity(productId,quantityInput){
          let newQuantity = quantityInput ? Number(quantityInput.value): 0;
          if(newQuantity<0 || newQuantity >= 1000){
            alert('Quantity must be at least 0 and less than 1000');
            return;
          }
          //changing quantity of item in cart
          updateQuantity(productId, newQuantity);

          //changing qunatity of product in html using dom
          const quantityLabel = document.querySelector(`.js-quantity-${productId}`);
          quantityLabel.innerHTML = newQuantity;
          // updateCheckoutQuantity();
          renderCheckoutHeader();

          //removing added class when clicking save
          const container = document.querySelector(`.js-cart-item-container-${productId}`)
          container.classList.remove('is-editing-quantity');
        }

        function deliveryOptionsHTML (matchingProduct,cartItem){
          let html =  '';
          deliveryOptions.forEach((deliveryOptions)=>{
            const today = dayjs();
            const deliveryDate = today.add(deliveryOptions.deliveryTime,'day');
            const dateString = deliveryDate.format('dddd, MMMM D');
            const priceString= deliveryOptions.priceCents === 0 
                                ? 'FREE' 
                                : `$${formatCurrency(deliveryOptions.priceCents)} -`;
            const isChecked = deliveryOptions.id === cartItem.deliveryOptionId 
                                ? 'checked'
                                : '';


          html += `
                <div class="delivery-option js-delivery-option"
                  data-product-id= "${matchingProduct.id}" data-delivery-option-id = "${deliveryOptions.id}">
                    <input type="radio"
                      ${isChecked}
                      class="delivery-option-input"
                      name="delivery-option-${matchingProduct.id}">  
                    <div>
                      <div class="delivery-option-date">
                        ${dateString}
                      </div>
                      <div class="delivery-option-price">
                        ${priceString} Shipping
                      </div>
                    </div>
                  </div>
              `
          });
          return html;
        }

        document.querySelectorAll('.js-delivery-option')
            .forEach(elements =>{
              elements.addEventListener('click',()=>{
                let {productId,deliveryOptionId} = elements.dataset;
                updateDeliveryOption(productId, deliveryOptionId);
                renderOrderSummary(); //calling the same function to re- generating the html by replacing previous html (this technique is called recursion).
                renderPaymentSummary();

              });
            });

}
 
