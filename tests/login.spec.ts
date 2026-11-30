import { expect } from "@playwright/test";
import { test } from "../fixtures/pom-fixture";

test("Login test", async ({ page, loginPage }) => {
   const userName = process.env.USER_NAME;
   const password = process.env.PASSWORD;
   if (!userName || !password) {
      throw new Error("USER_NAME and PASSWORD must be set (see env-files/.env.example)");
   }

   await loginPage.gotoOrangeHrm();
   await loginPage.loginOrangeHrm(userName, password);

   await expect(page).toHaveURL(/dashboard/);
})
