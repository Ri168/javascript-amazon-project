import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; // default export method to expoert external library.
export const deliveryOptions = [
{
    id : '1',
    priceCents : 0,
    deliveryTime: 9
},
{
    id : '2',
    priceCents : 499 ,
    deliveryTime : 5
},
{
  
    id : '3',
    priceCents : 999,
    deliveryTime: 1
}]

export function getDeliveryOption(deliveryOptionId){
    let deliveryOption;
    deliveryOptions.forEach((option)=>{
      if(option.id === deliveryOptionId){
         deliveryOption = option;
       }
     });
     return deliveryOption || deliveryOptions[0];

}

export function isValidDeliveryOption(deliveryOptionId){
  let found = false;
  deliveryOptions.forEach((option)=>{
    if(option.id=== deliveryOptionId){
      found=true;
    }
  });
  return found;
}

export function calculateDeliveryDate(deliveryOption){
      const today = dayjs();
      let deliveryDate = today.add(deliveryOption.deliveryTime,'day');
      const deliveryDay= deliveryDate.day();
//6=saturday, 0=sunday
      if(deliveryDay === 6){
         deliveryDate = deliveryDate.add(2,'day');
      }else if(deliveryDay=== 0){
        deliveryDate =deliveryDate.add(1,'day');
      }
      const dateString = deliveryDate.format('dddd, MMMM D');
      return dateString;
}
