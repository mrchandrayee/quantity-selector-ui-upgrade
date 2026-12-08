(() => {
  const MIN = 1;
  const MAX = 99;
  const basicCount = document.getElementById("basic-count");
  const premiumCount = document.getElementById("count");
  const basicMessage = document.getElementById("basic-message");
  const premiumMessage = document.getElementById("premium-message");
  let basicQty = 1;
  let qty = 1;

  const updateBasic = () => {
    basicCount.textContent = String(basicQty);
    basicMessage.textContent = basicQty === MIN ? "Minimum quantity is 1" : basicQty === MAX ? "Maximum quantity is 99" : "";
    document.getElementById("basic-minus").disabled = basicQty <= MIN;
    document.getElementById("basic-plus").disabled = basicQty >= MAX;
  };

  const updatePremium = () => {
    premiumCount.textContent = String(qty).padStart(2, "0");
    premiumMessage.textContent = qty === MIN ? "Minimum quantity is 1" : qty === MAX ? "Maximum quantity is 99" : "";
    document.getElementById("minus").disabled = qty <= MIN;
    document.getElementById("plus").disabled = qty >= MAX;
  };

  document.getElementById("basic-plus").addEventListener("click", () => {
    if (basicQty < MAX) basicQty++;
    updateBasic();
  });
  document.getElementById("basic-minus").addEventListener("click", () => {
    if (basicQty > MIN) basicQty--;
    updateBasic();
  });
  document.getElementById("plus").addEventListener("click", () => {
    if (qty < MAX) qty++;
    updatePremium();
  });
  document.getElementById("minus").addEventListener("click", () => {
    if (qty > MIN) qty--;
    updatePremium();
  });

  updateBasic();
  updatePremium();
})();
