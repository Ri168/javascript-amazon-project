import{addToCart,cart, loadFromStorage, removeFromCart,updateDeliveryOption} from '../../data/cart.js';

describe('test suite: addToCart',()=>{

  beforeEach(()=>{
    spyOn(localStorage,'setItem');
  })

  it('adds an existing product to the cart',()=>{
     spyOn(localStorage,'getItem').and.callFake(()=>{
        return JSON.stringify([{
          productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
          quantity: 1,
          deliverOptionId : '1'
        }]);
      });
     loadFromStorage();
      
     addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
     expect(cart.length).toEqual(1);
     expect(localStorage.setItem).toHaveBeenCalledTimes(1);
     expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
     expect(cart[0].quantity).toEqual(2);

     expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 2,
        deliverOptionId : '1'
     }]));
     expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
     expect(cart[0].quantity).toEqual(2);

  });

   it('add new product to the cart',()=>{
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([]);
    });
    loadFromStorage();
    
    addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart[0].quantity).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId : '1'
     }]))
  });  
})

describe('test suite: removeFromCart',()=>{
  const productId1= "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

  beforeEach(()=>{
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
    }] )
  })
  loadFromStorage();
});
  it('remove a productId that is in the cart',()=>{
      expect(cart.length).toEqual(2);
      removeFromCart(productId1);
      expect(cart.length).toEqual(1);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{
      productId : productId2 ,
      quantity : 2,
      deliveryOptionId : '2'
    }]))
  });
  it('remove a productId that is not in the cart',()=>{
    removeFromCart('does-not-exist');
    expect(cart.length).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify([{  
      productId :productId1 ,
      quantity : 2,
      deliveryOptionId : '1'
    },
    {
      productId : productId2 ,
      quantity : 2,
      deliveryOptionId : '2'
    }]));
  })
})

describe('test suite: updateDeliveryOption',()=>{
  beforeEach(()=>{
    spyOn(localStorage,'setItem');
    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([{
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId : '1'
      }]);
    });
     loadFromStorage();
  });

  it('updateDeliveryOption if product is not in the cart',()=>{
    updateDeliveryOption('15b6fc6f-327a-4ec4-896f-486349e85a3d','3');
    
    expect(cart[0].deliveryOptionId).toEqual('3');
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart.length).toEqual(1);
    expect(cart[0].quantity).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '3'
    }]));
  });

  it('do nothing if productId is not in the cart',()=>{
    updateDeliveryOption('does-not-exist','3');

    expect(cart[0].deliveryOptionId).toEqual('1');
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart.length).toEqual(1);
    expect(cart[0].quantity).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  })

  it('do nothing if deliveryOptionId does not exist',()=>{
    updateDeliveryOption('15b6fc6f-327a-4ec4-896f-486349e85a3d','does-not-exist');

    expect(cart[0].deliveryOptionId).toEqual('1');
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart.length).toEqual(1);
    expect(cart[0].quantity).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  })

})