const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const regex = /<span class="price">₹([0-9,]+)\*<\/span>\s*<span class="old-price">₹([0-9,]+)\*<\/span>/g;

function parsePrice(str) {
    return parseInt(str.replace(/,/g, ''));
}

function formatPrice(num) {
    let numStr = num.toString();
    if (numStr.length <= 3) return numStr;
    let lastThree = numStr.substring(numStr.length-3);
    let otherNumbers = numStr.substring(0, numStr.length-3);
    if(otherNumbers !== '') lastThree = ',' + lastThree;
    return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
}

let count = 0;
let modifiedHtml = html.replace(regex, (match, priceStr, oldPriceStr) => {
    count++;
    let p = parsePrice(priceStr);
    let o = parsePrice(oldPriceStr);
    
    let multiplier = 2.0; // Standard 2x increase
    
    // Adjust multiplier based on base price to map to reality (International vs Domestic)
    if (p > 80000) {
       multiplier = 2.4; // High end 
    } else if (p > 50000) {
       multiplier = 2.3; // Mid-high end
    } else if (p < 20000) {
       multiplier = 2.2; // Increase super cheap options more
    }
    
    // Calculate new price, round to nearest 500
    let newPrice = Math.round((p * multiplier) / 500) * 500;
    
    // Standardize 'old price' calculation logic
    let newOldPrice = newPrice + Math.round(newPrice * 0.25 / 500) * 500; // Automatically 25% higher markup
    
    return `<span class="price">₹${formatPrice(newPrice)}*</span> <span class="old-price">₹${formatPrice(newOldPrice)}*</span>`;
});

fs.writeFileSync('index.html', modifiedHtml);
console.log(`Prices updated successfully! Total packages modified: ${count}`);
