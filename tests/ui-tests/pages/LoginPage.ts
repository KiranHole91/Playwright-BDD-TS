import { Locator, Page } from "@playwright/test"

class LoginPage {

    readonly page : Page;

    constructor(page : Page)
    {
        this.page = page ;
    }
}