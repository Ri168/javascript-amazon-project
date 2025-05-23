export function getDeliveryOption(deliveryOptionId){
    let deliveryOption;
          deliveryOptions.forEach((option)=>{
            if(option.id === deliveryOptionId){
              deliveryOption = option;
            }
          });
    return deliveryOption;
}


export const deliveryOptions = [
{
    id : '1',
    priceCents : 0,
    deliveryTime: 7 
},
{
    id : '2',
    priceCents : 499 ,
    deliveryTime : 3
},
{
  
    id : '3',
    priceCents : 999,
    deliveryTime: 1
}]