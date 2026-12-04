import { test as baseTest, createBdd } from 'playwright-bdd';
import * as pages from '../pages/index';
import { Page } from '@playwright/test';

type fixtures = {
  loginPage: pages.LoginPage;
};

/**
 * 
 * createTestFunction is a fixture factory. You give it a Page Object class, 
 * and it gives back the fixture function that Playwright's test.extend() expects.
 * That way you don't have to write the same async ({ page }, use) => { await use(new X(page)) } code for every page.

The generic type <T ...>

***<T extends new (page: Page) => InstanceType<T>>

T is a placeholder for "a class that I will give you later".
It’s not a real class yet — it’s a type variable, waiting to be filled.
extends new (page: Page) → means:
“This class must be creatable with the new keyword, and must take a page as its only parameter.”
=> InstanceType<T> → means:
“When I make an object from that class, I get the correct type of object — 
with all the real methods from that page class.”
Example:
If I pass LoginPage:
T becomes the LoginPage class type (the blueprint).
InstanceType<T> becomes an actual LoginPage object (the actor).

3rd:-
The first arrow function
(PageClass: T) => 
Example:
If you call:
createTestFunction(LoginPage)
PageClass now represents the LoginPage class (not an object, but the class itself).

4th:-
The returned function
({ page }: { page: Page }, use: (fixture: InstanceType<T>) => Promise<void>) =>
This is what the director gives you back — a function that Playwright will call during your test.
{ page }: { page: Page } → Playwright hands in the stage where the actor will perform.
use(...) → A special Playwright callback that says:
“Here, give me your prepared actor and I’ll hand them to the test.”

5th:-
The final line
use(new PageClass(page));
Here’s the magic moment:
new PageClass(page) → Creates a brand new actor (page object) from the blueprint, putting them on the correct stage.
use(...) → Sends that actor straight into your test code.

 */

const createTestFunction =
  <T extends new (page: Page) => InstanceType<T>>(PageClass: T) =>
  (
    { page }: { page: Page },
    use: (fixture: InstanceType<T>) => Promise<void>
  ) =>
    use(new PageClass(page));

export const test = baseTest.extend<fixtures>({
  loginPage: createTestFunction(pages.LoginPage),
});

export const { Given, When, Then } = createBdd(test);
