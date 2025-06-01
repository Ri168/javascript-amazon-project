class Cart{
  cartItem ; //public property 
  #localStorageKey ; //private property

  constructor(localStorageKey){
    this.#localStorageKey= localStorageKey;
    this.#loadFromStorage();
  }

   #loadFromStorage(){
        this.cartItem = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [{ 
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

      saveToStorage(){
         localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItem));
      };

      addToCart(productId){
        const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
        let dropdownValue = quantitySelector? Number(quantitySelector.value) : 1;

        let matchingItem;
            this.cartItem.forEach(cartItem =>{
              if(productId === cartItem.productId){
                matchingItem = cartItem;
              }
            })
            if(matchingItem){
              matchingItem.quantity += dropdownValue;
            }else{
              this.cartItem.push({
                productId,
                // productId : productId,
                quantity : dropdownValue,
                deliveryOptionId: '1'
              });
            }
            this.saveToStorage();
  };

  removeFromCart(productId){
    const newCart =[];
    this.cartItem.forEach(cartItem =>{
      if(cartItem.productId !== productId){
        newCart.push(cartItem);
      }
    })
    this.cartItem = newCart;
    this.saveToStorage();
  };

  
  calculateCartQuantity(){
    let cartQuantity=0;
    this.cartItem.forEach(cartItem =>{
      cartQuantity += cartItem.quantity;
    });
    return cartQuantity;
  };

  updateQuantity(productId, newQuantity){
    let matchingProduct;
    this.cartItem.forEach(cartItem =>{
      if(productId === cartItem.productId){
        matchingProduct= cartItem;
      }
    });
      matchingProduct.quantity= newQuantity;
      this.saveToStorage();
  };
  
  updateDeliveryOption(productId, deliveryOptionId){
   let matchingProduct;
    this.cartItem.forEach(cartItem =>{
      if(productId === cartItem.productId){
        matchingProduct= cartItem;
      }
    });
    matchingProduct.deliveryOptionId = deliveryOptionId;
    this.saveToStorage();
  }
}

const cart= new Cart('cart-oop');
const businessCart= new Cart('cart-business');

console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);