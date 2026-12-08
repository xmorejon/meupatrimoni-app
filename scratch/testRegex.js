const text = `Cristina, 
 te informamos de que CET10-FORMACIO ha realizado una retención de 243.00 EUR en tu tarjeta terminada en 1031.`;
const amountRegex = /una\s+retenci(?:o|ó)n? de\s+(\d+[.,]\d{2})\s+EUR/i;
const merchantRegex = /(?:de que|que)\s+(.+?)\s+ha realizado/i;
console.log('amount match:', text.match(amountRegex));
console.log('merchant match:', text.match(merchantRegex));
