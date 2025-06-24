import{formatCurrency} from '../../scripts/utils/money.js';

describe('Test suite: FormatCurrency', ()=>{
  it('convert dollars to cents',()=>{
    expect(formatCurrency(2091)).toEqual('20.91');
  });

  it('work with 0',()=>{
    expect(formatCurrency(0)).toEqual('0.00');
  });
  it('round up to nearest cent',()=>{
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
  it('round down to nearest cent',()=>{
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });
  it('work with negative numbers',()=>{
    expect(formatCurrency(-2004)).toEqual('-20.04')
  })
  
})