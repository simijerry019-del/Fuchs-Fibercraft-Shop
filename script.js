// PAYPAL_LINK has been set to your PayPal.me URL.
// Clicking Buy opens PayPal in a new tab (if available) or opens Discord and copies the invite when PayPal not set.
const PAYPAL_LINK = 'https://www.paypal.me/FuchsFibercraft12';
const DISCORD_LINK = 'https://discord.gg/pqsC66NgYS';

function handleBuyClick(e){
  const btn = e.currentTarget;
  const item = btn.dataset.item || 'Item';
  const price = btn.dataset.price || '';
  if(PAYPAL_LINK && PAYPAL_LINK !== 'PAYPAL_LINK'){
    // Open PayPal in a new tab. (You can add amount query if you want.)
    const url = PAYPAL_LINK;
    window.open(url, '_blank');
    // optional: give visual feedback
    const orig = btn.textContent;
    btn.textContent = 'Opening PayPal';
    setTimeout(()=> btn.textContent = orig, 1500);
  } else {
    // No PayPal provided — open Discord and copy invite to clipboard
    navigator.clipboard && navigator.clipboard.writeText(DISCORD_LINK).catch(()=>{});
    window.open(DISCORD_LINK, '_blank');
    const orig = btn.textContent;
    btn.textContent = 'Open Discord';
    setTimeout(()=> btn.textContent = orig, 1800);
  }
}

document.querySelectorAll('.buy').forEach(b=>{
  b.addEventListener('click', handleBuyClick);
});
