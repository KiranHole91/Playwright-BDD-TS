import { Locator, Page } from '@playwright/test';

const DEFAULT_BASE_URL = 'https://ecommerce-playground.lambdatest.io/';

export class LoginPage {
    readonly page: Page;
    readonly logo: Locator;
    readonly myAccountMenu: Locator;
    readonly loginLink: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorAlert: Locator;
    readonly myAccountHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.logo = page.getByAltText('LambdaTest Playground');
        this.myAccountMenu = page.getByRole('button', { name: 'My account' });
        this.loginLink = page.getByRole('link', { name: 'Login' });
        this.emailInput = page.getByPlaceholder('E-Mail Address');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorAlert = page.locator('.alert-danger');
        this.myAccountHeading = page.getByRole('heading', { name: 'My Account' });
    }

    async open() {
        await this.page.goto(process.env.BASE_URL ?? DEFAULT_BASE_URL);
    }

    async goToLogin() {
        await this.myAccountMenu.hover();
        await this.loginLink.click();
    }

    async login(emailAddress: string, password: string) {
        await this.goToLogin();
        await this.emailInput.fill(emailAddress);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
