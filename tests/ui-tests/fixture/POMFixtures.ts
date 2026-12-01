import {test as baseTest, createBdd} from 'playwright-bdd'
import { LoginPage } from '../pages/LoginPage'


type fixtures = {
    loginPage : LoginPage;
}


export const test = baseTest.extend<fixtures> ({
    loginPage : async function ({page}, use) 
                {
                await use (new LoginPage(page)); 
                },
})


export const { Given, When, Then } = createBdd(test);
