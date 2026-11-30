import { Given, When, Then } from "../fixtures/test.js";


Given('the user in on BlazeDemo homepage', async ({homePage}) => {
  await homePage.navigate();
});

When('the user selects {string} as the departure city', async ({homePage}, departure) => {
  await homePage.selectDepartureCity(departure);
});

When('the user selects {string} as the destination city', async ({homePage}, destination) => {
  await homePage.selectDestinationCity(destination);
});

When('the user clicks on the Find Flights button', async ({homePage}) => {
  await homePage.clickFindFlights();
});

When('the user chooses the flight {string}', async ({reservePage}, flight) => {
  await reservePage.chooseFlight(flight);
});

When('the user fills the field name with {string}', async ({purchasePage}, name) => {
  await purchasePage.fillName(name);
});


When('the user fills the field address with {string}', async ({purchasePage}, address ) => {
  await purchasePage.fillAddress(address);
});

When('the user fills the field city with {string}', async ({purchasePage}, city) => {
  await purchasePage.fillCity(city);
});

When('the user fills the field state with {string}', async ({purchasePage}, state) => {
  await purchasePage.fillState(state);
});

When('the user fills the field zip code with {string}', async ({purchasePage}, zip) => {
 await purchasePage.fillZip(zip);
});

When('the user selects the field card type with {string}', async ({purchasePage}, card) => {
  await purchasePage.selectCard(card);
});

When('the user fills the field credit card number with {string}', async ({purchasePage}, cardNumber) => {
  await purchasePage.fillCardNumber(cardNumber)
});

When('the user fills the field month with {string}', async ({purchasePage}, month) => {
  await purchasePage.fillCardMonth(month)
});

When('the user fills the field year with {string}', async ({purchasePage}, year) => {
  await purchasePage.fillCardYear(year)
});

When('the user fills the field name on card with {string}', async ({purchasePage}, nameOnCArd) => {
 await purchasePage.fillNameOnCard(nameOnCArd)
});

When('the user checks the Remember me checkbox', async ({purchasePage}) => {
  await purchasePage.checkRememberMe()
});

When('the user clicks on Purchase Flight button', async ({purchasePage}) => {
 await purchasePage.clickFlightButton()
});

Then('the user should see a confirmation message', async ({confirmationPage}) => {
 await confirmationPage.getConfirmationMessage()
});

