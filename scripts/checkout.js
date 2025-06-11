import{renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
// import '../../data/cart-class.js';
// import '../../data/backend-practice.js';
import { loadProductsFetch } from '../data/products.js';
import { loadCart } from '../data/cart.js';


async function loadPage(){
  console.log('load Page');

  await loadProductsFetch();
  const value= await new Promise((resolve)=>{
    loadCart(()=>{
      resolve('value3');
    })
  });

  renderOrderSummary();
  renderPaymentSummary();
  return 'value2';
}
loadPage();

/*Promise.all([
 loadProductsFetch(),
  new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
   });
})

]).then((values)=>{
  console.log(values)
  renderOrderSummary();
  renderPaymentSummary();
});*/

/*
//to create a new promise object.
new Promise((resolve)=>{
  loadProducts(()=>{
     resolve('value1');
  });

}).then((value)=>{
  console.log(value);
  new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    });
  });

}).then(()=>{
  renderOrderSummary();
  renderPaymentSummary();
})*/

/*
loadProducts(()=>{
  renderOrderSummary();
  renderPaymentSummary();
});*/
 