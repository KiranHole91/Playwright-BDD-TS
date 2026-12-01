@login
Feature: Customer login
  As a registered customer
  I want to log in to my account
  So that I can manage my orders and details

  Background:
    Given I am on the login page

  @smoke @positive
  Scenario: Registered customer logs in with valid credentials
    When I log in with email "<email>" and password "<password>"
    Then I should see the My Account page

  @negative
  Scenario Outline: Login is rejected when <reason>
    When I log in with email "<email>" and password "<password>"
    Then I should see the login error "<error>"
    And I should remain on the login page

    Examples:
      | reason                  | email                  | password  | error                                                 |
      | password is incorrect   | registered@test.com    | Wrong@123 | Warning: No match for E-Mail Address and/or Password. |
      | email is not registered | not_a_user@test.com    | Test@1234 | Warning: No match for E-Mail Address and/or Password. |
      | email is blank          |                        | Test@1234 | Warning: No match for E-Mail Address and/or Password. |
      | password is blank       | registered@test.com    |           | Warning: No match for E-Mail Address and/or Password. |
      | email format is invalid | abc@                   | Test@1234 | Warning: No match for E-Mail Address and/or Password. |