
Feature: Plane ticket purchase

  Scenario Outline: The user successfully purchases a plane ticket

    Given the user in on BlazeDemo homepage
    When the user selects "<departure>" as the departure city
    And the user selects "<destination>" as the destination city
    And the user clicks on the Find Flights button 
    And the user chooses the flight "<flight>"
    And the user fills the field name with "<name>"
    And the user fills the field address with "<address>"
    And the user fills the field city with "<city>"
    And the user fills the field state with "<state>"
    And the user fills the field zip code with "<zip>"
    And the user selects the field card type with "<card>"
    And the user fills the field credit card number with "<cardNumber>"
    And the user fills the field month with "<month>"
    And the user fills the field year with "<year>"
    And the user fills the field name on card with "<nameOnCard>"
    And the user checks the Remember me checkbox
    And the user clicks on Purchase Flight button
    Then the user should see a confirmation message

    Examples:
      | departure | destination | flight              | name          | address         | city       | state | zip   | card             | cardNumber       | month | year | nameOnCard    |
      | Boston    | Cairo       | 12 Virgin America   | John Silver   | 123 Main St     | Boston     | MA    | 02101 | American Express | 1234567890123456 | 12    | 2026 | John Silver   |
      | Paris     | London      | 4346 Lufthansa      | Jane Smith    | 456 Oak Ave     | Paris      | ID    | 75001 | Visa             | 9876543210987654 | 06    | 2027 | Jane Smith    |
      | Portland  | Rome        | 9696	Aer Lingus    | Michael Brown | 789 Pine St     | Portland   | OR    | 97201 | Diner's Club     | 5555555555554444 | 08    | 2026 | Michael Brown |
      | San Diego | Dublin      | 234	United Airlines | Emily Johnson | 321 Sunset Blvd | San Diego  | CA    | 92101 | Visa             | 4111111111111111 | 10    | 2028 | Emily Johnson |
       