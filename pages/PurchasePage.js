export class PurchasePage {
  constructor(page) {
    this.page = page;
    this.nameInput = page.locator("#inputName");
    this.addressInput = page.locator("#address");
    this.cityInput = page.locator("#city");
    this.stateInput = page.locator("#state");
    this.zipCodeInput = page.locator("#zipCode");
    this.cardSelection = page.locator("#cardType");
    this.cardNumberInput = page.locator("#creditCardNumber");
    this.cardMonthInput = page.locator("#creditCardMonth");
    this.cardYearInput = page.locator("#creditCardYear");
    this.nameOnCardInput = page.locator("#nameOnCard");
    this.rememberCheckbox = page.getByRole("checkbox", { name: "Remember me" });
    this.purchaseFlightButton = page.locator(
      'input[type="submit"].btn.btn-primary',
    );
  }
 async fillName(name){
await this.nameInput.fill(name);
  }

async fillAddress(address){
await this.addressInput.fill(address);
 }

async fillCity(city){
await this.cityInput.fill(city);
}

async fillState(state){
await this.stateInput.fill(state);
}

async fillZip(zip){
await this.zipCodeInput.fill(zip);
}

async selectCard(card){
await this.cardSelection.selectOption({ label: card });
}

async fillCardNumber(cardNumber){
await this.cardNumberInput.fill(cardNumber)
}

async fillCardMonth(month){
await this.cardMonthInput.fill(month)
}

async fillCardYear(year){
await this.cardYearInput.fill(year)
}

async fillNameOnCard(nameOnCard){
await this.nameOnCardInput.fill(nameOnCard)
}

async checkRememberMe(){
await this.rememberCheckbox.check()
}

async clickFlightButton(){
await this.purchaseFlightButton.click()
}

}
