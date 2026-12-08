const html = `<tr>
<td align="center" style="color: #333333; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.25; mso-line-height-rule: exactly; text-align: center;">
Xavier, <br>
t'informem que <strong>SP MIM SHOES ha efectuat una retenció de 43.59 EUR a la targeta</strong> que acaba en 4830. <br><br>
Per obtenir més informació, entra a la <strong>banca en línia.</strong>
</td>
</tr>`;

function decodeBase64Url(data){return data;}
function cleanEmailText(text){
  const withoutBlocks = text
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<br\s*\/?\>/gi, " ")
    .replace(/<\/(?:p|div|tr|td|th|li|h[1-6])\>/gi, " ")
    .replace(/<[^>]*>/g, "");
  return withoutBlocks.replace(/\s+/g, " ").trim();
}

const cleaned = cleanEmailText(html);
const amountRegex = /una\s+retenci(?:o|ó)n? de\s+(\d+[.,]\d{2})\s+EUR/i;
const merchantRegex = /t['’]informem que\s+(.+?)\s+ha efectuat/i;
console.log('cleaned:', cleaned);
console.log('amount:', cleaned.match(amountRegex));
console.log('merchant:', cleaned.match(merchantRegex));
