export class HomePage {
    constructor(page) {
        this.page = page;
        this.departureCitySelection = page.locator('select[name="fromPort"]');
        this.destinationCitySelection = page.locator('select[name="toPort"]');
        this.findFlightsButton = page.locator('input[type="submit"].btn.btn-primary');
    }

    async navigate() {
        await this.page.goto("https://blazedemo.com/");
    }

    async selectDepartureCity(departure) {
        await this.departureCitySelection.selectOption({ label: departure });
    }

    async selectDestinationCity(destination) {
        await this.destinationCitySelection.selectOption({ label: destination });
    }

    async clickFindFlights() {
        await this.findFlightsButton.click();
    }
}