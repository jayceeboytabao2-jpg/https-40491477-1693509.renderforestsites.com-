export const StoreView = {
  renderBenefits(benefits) {
    document.getElementById("why").innerHTML = benefits
      .map(b => `<div class="box"><h3>${b.title}</h3><p>${b.text}</p></div>`)
      .join("");
  },
  renderReviews(reviews) {
    document.getElementById("reviews").innerHTML = reviews
      .map(r => `<div class="box quote"><p>"${r.quote}"</p><span>— ${r.author}</span></div>`)
      .join("");
  },
  renderFooter(contact) {
    document.getElementById("info").innerHTML = `
      <p>Contact: ${contact.email} | ${contact.phone}</p>
      <p>Address: ${contact.address} | Hours: ${contact.hours}</p>
    `;
  }
};
