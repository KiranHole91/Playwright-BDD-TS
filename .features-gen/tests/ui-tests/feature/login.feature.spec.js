// Generated from: tests\ui-tests\feature\login.feature
import { test } from 'playwright-bdd';

test.describe('Customer login', () => {
  test.beforeEach('Background', async ({ Given, page }, testInfo) => {
    if (testInfo.error) return;
    await Given('I am on the login page', null, { page });
  });

  test(
    'Registered customer logs in with valid credentials',
    { tag: ['@login', '@smoke', '@positive'] },
    async ({ When, Then, page }) => {
      await When(
        'I log in with email "<email>" and password "<password>"',
        null,
        { page }
      );
      await Then('I should see the My Account page', null, { page });
    }
  );

  test.describe('Login is rejected when <reason>', () => {
    test(
      'Login is rejected when password is incorrect',
      { tag: ['@login', '@negative'] },
      async ({ When, Then, And, page }) => {
        await When(
          'I log in with email "registered@test.com" and password "Wrong@123"',
          null,
          { page }
        );
        await Then(
          'I should see the login error "Warning: No match for E-Mail Address and/or Password."',
          null,
          { page }
        );
        await And('I should remain on the login page', null, { page });
      }
    );

    test(
      'Login is rejected when email is not registered',
      { tag: ['@login', '@negative'] },
      async ({ When, Then, And, page }) => {
        await When(
          'I log in with email "not_a_user@test.com" and password "Test@1234"',
          null,
          { page }
        );
        await Then(
          'I should see the login error "Warning: No match for E-Mail Address and/or Password."',
          null,
          { page }
        );
        await And('I should remain on the login page', null, { page });
      }
    );

    test(
      'Login is rejected when email is blank',
      { tag: ['@login', '@negative'] },
      async ({ When, Then, And, page }) => {
        await When('I log in with email "" and password "Test@1234"', null, {
          page,
        });
        await Then(
          'I should see the login error "Warning: No match for E-Mail Address and/or Password."',
          null,
          { page }
        );
        await And('I should remain on the login page', null, { page });
      }
    );

    test(
      'Login is rejected when password is blank',
      { tag: ['@login', '@negative'] },
      async ({ When, Then, And, page }) => {
        await When(
          'I log in with email "registered@test.com" and password ""',
          null,
          { page }
        );
        await Then(
          'I should see the login error "Warning: No match for E-Mail Address and/or Password."',
          null,
          { page }
        );
        await And('I should remain on the login page', null, { page });
      }
    );

    test(
      'Login is rejected when email format is invalid',
      { tag: ['@login', '@negative'] },
      async ({ When, Then, And, page }) => {
        await When(
          'I log in with email "abc@" and password "Test@1234"',
          null,
          { page }
        );
        await Then(
          'I should see the login error "Warning: No match for E-Mail Address and/or Password."',
          null,
          { page }
        );
        await And('I should remain on the login page', null, { page });
      }
    );
  });
});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [
    ({}, use) => use('tests\\ui-tests\\feature\\login.feature'),
    { scope: 'test', box: true },
  ],
  $bddFileData: [({}, use) => use(bddFileData), { scope: 'test', box: true }],
});

const bddFileData = [
  // bdd-data-start
  {
    pwTestLine: 10,
    pickleLine: 11,
    tags: ['@login', '@smoke', '@positive'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 8,
        keywordType: 'Context',
        textWithKeyword: 'Given I am on the login page',
        isBg: true,
        stepMatchArguments: [],
      },
      {
        pwStepLine: 11,
        gherkinStepLine: 12,
        keywordType: 'Action',
        textWithKeyword:
          'When I log in with email "<email>" and password "<password>"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"<email>"',
              children: [
                { start: 21, value: '<email>', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
          {
            group: {
              start: 43,
              value: '"<password>"',
              children: [
                { start: 44, value: '<password>', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 12,
        gherkinStepLine: 13,
        keywordType: 'Outcome',
        textWithKeyword: 'Then I should see the My Account page',
        stepMatchArguments: [],
      },
    ],
  },
  {
    pwTestLine: 17,
    pickleLine: 23,
    tags: ['@login', '@negative'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 8,
        keywordType: 'Context',
        textWithKeyword: 'Given I am on the login page',
        isBg: true,
        stepMatchArguments: [],
      },
      {
        pwStepLine: 18,
        gherkinStepLine: 17,
        keywordType: 'Action',
        textWithKeyword:
          'When I log in with email "registered@test.com" and password "Wrong@123"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"registered@test.com"',
              children: [
                { start: 21, value: 'registered@test.com', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
          {
            group: {
              start: 55,
              value: '"Wrong@123"',
              children: [
                { start: 56, value: 'Wrong@123', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 19,
        gherkinStepLine: 18,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see the login error "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 30,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
                  children: [{}],
                },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 20,
        gherkinStepLine: 19,
        keywordType: 'Outcome',
        textWithKeyword: 'And I should remain on the login page',
        stepMatchArguments: [],
      },
    ],
  },
  {
    pwTestLine: 23,
    pickleLine: 24,
    tags: ['@login', '@negative'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 8,
        keywordType: 'Context',
        textWithKeyword: 'Given I am on the login page',
        isBg: true,
        stepMatchArguments: [],
      },
      {
        pwStepLine: 24,
        gherkinStepLine: 17,
        keywordType: 'Action',
        textWithKeyword:
          'When I log in with email "not_a_user@test.com" and password "Test@1234"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"not_a_user@test.com"',
              children: [
                { start: 21, value: 'not_a_user@test.com', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
          {
            group: {
              start: 55,
              value: '"Test@1234"',
              children: [
                { start: 56, value: 'Test@1234', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 25,
        gherkinStepLine: 18,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see the login error "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 30,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
                  children: [{}],
                },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 26,
        gherkinStepLine: 19,
        keywordType: 'Outcome',
        textWithKeyword: 'And I should remain on the login page',
        stepMatchArguments: [],
      },
    ],
  },
  {
    pwTestLine: 29,
    pickleLine: 25,
    tags: ['@login', '@negative'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 8,
        keywordType: 'Context',
        textWithKeyword: 'Given I am on the login page',
        isBg: true,
        stepMatchArguments: [],
      },
      {
        pwStepLine: 30,
        gherkinStepLine: 17,
        keywordType: 'Action',
        textWithKeyword: 'When I log in with email "" and password "Test@1234"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '""',
              children: [
                { start: 21, value: '', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
          {
            group: {
              start: 36,
              value: '"Test@1234"',
              children: [
                { start: 37, value: 'Test@1234', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 31,
        gherkinStepLine: 18,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see the login error "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 30,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
                  children: [{}],
                },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 32,
        gherkinStepLine: 19,
        keywordType: 'Outcome',
        textWithKeyword: 'And I should remain on the login page',
        stepMatchArguments: [],
      },
    ],
  },
  {
    pwTestLine: 35,
    pickleLine: 26,
    tags: ['@login', '@negative'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 8,
        keywordType: 'Context',
        textWithKeyword: 'Given I am on the login page',
        isBg: true,
        stepMatchArguments: [],
      },
      {
        pwStepLine: 36,
        gherkinStepLine: 17,
        keywordType: 'Action',
        textWithKeyword:
          'When I log in with email "registered@test.com" and password ""',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"registered@test.com"',
              children: [
                { start: 21, value: 'registered@test.com', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
          {
            group: {
              start: 55,
              value: '""',
              children: [
                { start: 56, value: '', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 37,
        gherkinStepLine: 18,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see the login error "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 30,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
                  children: [{}],
                },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 38,
        gherkinStepLine: 19,
        keywordType: 'Outcome',
        textWithKeyword: 'And I should remain on the login page',
        stepMatchArguments: [],
      },
    ],
  },
  {
    pwTestLine: 41,
    pickleLine: 27,
    tags: ['@login', '@negative'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 8,
        keywordType: 'Context',
        textWithKeyword: 'Given I am on the login page',
        isBg: true,
        stepMatchArguments: [],
      },
      {
        pwStepLine: 42,
        gherkinStepLine: 17,
        keywordType: 'Action',
        textWithKeyword:
          'When I log in with email "abc@" and password "Test@1234"',
        stepMatchArguments: [
          {
            group: {
              start: 20,
              value: '"abc@"',
              children: [
                { start: 21, value: 'abc@', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
          {
            group: {
              start: 40,
              value: '"Test@1234"',
              children: [
                { start: 41, value: 'Test@1234', children: [{}] },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 43,
        gherkinStepLine: 18,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should see the login error "Warning: No match for E-Mail Address and/or Password."',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"Warning: No match for E-Mail Address and/or Password."',
              children: [
                {
                  start: 30,
                  value:
                    'Warning: No match for E-Mail Address and/or Password.',
                  children: [{}],
                },
                { children: [{}] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 44,
        gherkinStepLine: 19,
        keywordType: 'Outcome',
        textWithKeyword: 'And I should remain on the login page',
        stepMatchArguments: [],
      },
    ],
  },
]; // bdd-data-end
