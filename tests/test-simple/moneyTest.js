import { formatCurrency} from "../../scripts/utils/money.js";

console.log('Test suite:Format Currency');

console.log('convert dollars to cents');
if(formatCurrency(2091)=== '20.91'){
  console.log('Passed');
}else{
  console.log('Failed');
}


console.log('works with 0')
if(formatCurrency(0)=== '0.00'){
  console.log('Passed');
}else{
  console.log('Failed');
}


console.log('round up to nearest cent')
if(formatCurrency(2000.5)=== '20.01'){
  console.log('Passed');
}else{
  console.log('Failed');
}