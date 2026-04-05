Feature: Order workflow automation
  In order to validate the full API business workflow
  As a product delivery team
  I want to run login, customer creation, order creation, and status validation in a single scenario

  @workflow @regression @smoke @prod-safe
  Scenario: Customer creates a profile and creates a cart for the authenticated account
    Given I am authenticated as a workflow user
    And the authentication context should be available across step definition files
    When I create a new customer profile
    And I create a cart for the authenticated user
    Then the cart should be created successfully
    And the cart total should be correct
    And I should be able to fetch the created cart by id
