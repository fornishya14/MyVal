document.addEventListener("DOMContentLoaded", function () {
  fetch('config.json')
    .then(response => response.json())
    .then(config => {
      const fpNameStored = config.fpName;
      const spNameStored = config.spName;
      const storageQuote = localStorage.getItem("chosenQuote");

      const datas = {
        firstUser: fpNameStored,
        secondUser: spNameStored,
        quote: storageQuote
      };

      console.log("User Data (local only):", datas);
      // Use datas to update UI, NOT send anywhere
    })
    .catch(error => {
      console.error('Error loading config:', error);
    });
});
