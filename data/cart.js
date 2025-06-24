import { isValidDeliveryOption } from "./deliveryOptions.js";
export let cart;

loadFromStorage();
    export function loadFromStorage(){
        cart = JSON.parse(localStorage.getItem('cart')) || [{   // export is used to take the variables out from this file.
          productId : "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity : 2,
          deliveryOptionId : '1'
        },
        {
          productId : "15b6fc6f-327a-4ec4-896f-486349e85a3d",
          quantity : 2,
          deliveryOptionId : '2'
        }]; 
      };

    export function saveToStorage(){
      localStorage.setItem('cart',JSON.stringify(cart));
 };

 export function addToCart(productId){
  const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
  let dropdownValue = quantitySelector? Number(quantitySelector.value) : 1;

    let matchingItem;
        cart.forEach(cartItem =>{
          if(productId === cartItem.productId){
            matchingItem = cartItem;
          }
        })
        if(matchingItem){
          matchingItem.quantity += dropdownValue;
        }else{
          cart.push({
            productId,
            // productId : productId,
            quantity : dropdownValue,
            deliveryOptionId: '1'
          });
        }
        saveToStorage();
  };

  export function removeFromCart(productId){
    const newCart =[];
    cart.forEach(cartItem =>{
      if(cartItem.productId !== productId){
        newCart.push(cartItem);
      }
    })
    cart = newCart;
    saveToStorage();
  };

  export function calculateCartQuantity(){
    let cartQuantity=0;
    cart.forEach(cartItem =>{
      cartQuantity += cartItem.quantity;
    });
    return cartQuantity;
  }

  export function updateQuantity(productId, newQuantity){
    let matchingProduct;
    cart.forEach(cartItem =>{
      if(productId === cartItem.productId){
        matchingProduct= cartItem;
      }
    });
      matchingProduct.quantity= newQuantity;
      saveToStorage();
  }

  export function updateDeliveryOption(productId, deliveryOptionId){
   let matchingProduct;
    cart.forEach(cartItem =>{
      if(productId === cartItem.productId){
        matchingProduct= cartItem;
      }
    });
     if(!matchingProduct){
      return;
     }
     if(!isValidDeliveryOption(deliveryOptionId)){
      return;
     }
    matchingProduct.deliveryOptionId = deliveryOptionId
    saveToStorage();
  }

  export function loadCart(fun){
    let xhr= new XMLHttpRequest();
    xhr.addEventListener('load',()=>{
      console.log(xhr.response); 
      fun();
        });        
        
    xhr.open('GET','https://supersimplebackend.dev/cart')
    xhr.send();
  } 
