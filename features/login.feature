@login
Feature: Login functionality
  Background:
    Given the user launches the login page

  @smoke @positive
  Scenario: Verify login with valid credentials
    When the user enters username "practice"
    And the user enters password "SuperSecretPassword!"
    And the user clicks the login button
    Then the user should be redirected to the home page
    And the user should see the login success message

  @regression @negative
  Scenario: Verify login with invalid username
    When the user enters username "wrongUser"
    And the user enters password "SuperSecretPassword!"
    And the user clicks the login button
    Then the user should see error message "Your password is invalid!"
    And the user should be redirected to the login page

  @regression @negative
  Scenario: Verify login with invalid password
    When the user enters username "practice"
    And the user enters password "WrongPassword"
    And the user clicks the login button
    Then the user should see error message "Your password is invalid!"
    And the user should be redirected to the login page

  @regression @negative
  Scenario: Verify login with an empty username
    When the user enters username ""
    And the user enters password "SuperSecretPassword!"
    And the user clicks the login button
    Then the user should see error message "Your username is invalid!"
    And the user should be redirected to the login page

  @regression @negative
  Scenario: Verify login with an empty password
    When the user enters username "practice"
    And the user enters password ""
    And the user clicks the login button
    Then the user should see error message "Your password is invalid!"
    And the user should be redirected to the login page

  @regression
  Scenario: Verify logout functionality
    When the user logs in with username "practice" and password "SuperSecretPassword!"
    Then the user should be redirected to the home page
    And the user should see the login success message
    When the user clicks the logout button
    Then the user should be redirected to the login page
    And the user should see the logout confirmation
