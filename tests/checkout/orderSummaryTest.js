import{renderOrderSummary} from '../../scripts/checkout/orderSummary.js';
import { loadFromStorage,cart } from '../../data/cart.js';
import { loadProductsFetch } from '../../data/products.js';

describe('test suite: renderOrderSummary',()=>{
   const productId1= "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
   const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

   //done is a function provided by jasmine to wait for the certain code to finish rather than going automatically to next line. In short lets us control when to go to the next step
   //beforAll is a hook which will run before all the tests.

   beforeAll((done)=>{
    loadProductsFetch().then(()=>{
      done();
    });
   })

  beforeEach(()=>{
     document.querySelector('.js-test-container').innerHTML = 
      `<div class="js-order-summary"></div> 
      <div class="js-checkout-header"></div>
      <div class="js-payment-summary"></div>
        `;
    //creating a mock for localStorage
      spyOn(localStorage,'setItem');
      spyOn(localStorage,'getItem').and.callFake(()=>{
        return JSON.stringify([{  
          productId :productId1 ,
          quantity : 2,
          deliveryOptionId : '1'
        },
        {
          productId : productId2 ,
          quantity : 2,
          deliveryOptionId : '2'
        }] );
      });  
      loadFromStorage();
      renderOrderSummary();
  }) 
  //testing how the page looks
  it('displays the cart',()=>{
      // to check if the products added is displayed or not.
      expect(
        document.querySelectorAll('.js-cart-container').length  ).toEqual(2);
        
      //to check the quantity of added product is correct or not 
      expect(
        document.querySelector(`.js-product-quantity-${productId1}`).innerText
      ).toContain('Quantity: 2');
      expect(
        document.querySelector(`.js-product-quantity-${productId2}`).innerText
      ).toContain('Quantity: 2');

      //to check if name of added product is correct or not.
      expect(
        document.querySelector(`.js-product-name-${productId1}`).innerText
      ).toContain('Black and Gray Athletic Cotton Socks - 6 Pairs');

      expect(
        document.querySelector(`.js-product-name-${productId2}`).innerText
      ).toContain('Intermediate Size Basketball');

      //to check if price displayed is correct or not.
      expect(
        document.querySelector(`.js-product-price-${productId1}`).innerText
      ).toEqual('$10.90');

      expect(
        document.querySelector(`.js-product-price-${productId2}`).innerText
      ).toEqual('$20.95');
  });
//testing the behaviour of page
  it('remove a product from cart',()=>{
      document.querySelector(`.js-delete-link-${productId1}`).click();
      expect(
        document.querySelectorAll('.js-cart-container').length
      ).toEqual(1);

      expect(
        document.querySelector(`.js-cart-item-container-${productId1}`)
      ).toEqual(null);

      expect(
        document.querySelector(`.js-cart-item-container-${productId2}`)
      ).not.toEqual(null);

      expect(cart.length).toEqual(1);
      expect(cart[0].productId).toEqual(productId2);
  });

  it('update delivery options',()=>{
    document.querySelector(`.js-delivery-option-${productId1}-${3}`).click();
    expect(
      document.querySelector(`.js-delivery-option-input-${productId1}-${3}`).checked
    ).toEqual(true);
    expect(cart.length).toEqual(2);
    expect(cart[0].productId).toEqual(productId1);
    expect(cart[0].deliveryOptionId).toEqual('3');

    expect(
      document.querySelector('.js-payment-summary-shipping').innerText
    ).toEqual('$14.98')

     expect(
      document.querySelector('.js-payment-summary-total').innerText
    ).toEqual('$86.55')
  })

  //creating afterEach hook
  afterEach(()=>{
     document.querySelector('.js-test-container').innerHTML='';
  })
})