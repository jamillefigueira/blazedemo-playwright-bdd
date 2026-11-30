export class ReservePage {
  constructor(page) {
    this.page = page;

    this.chooseFlightButton = (flight) =>
      page.getByRole("row", {
        name: `Choose This Flight ${flight}`
      }).getByRole("button");
  }

  async chooseFlight(flight) {
    await this.chooseFlightButton(flight).click();
  }
}



