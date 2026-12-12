import { Before, After, BeforeAll, AfterAll, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser } from "playwright";
import { CustomWorld } from "./world";
import { Environment } from "../config/environment";
import { BasicFormPage } from "../pages/basicForm.page";

setDefaultTimeout(30 * 1000);

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: Environment.headless === "true" });
});

Before(async function (this: CustomWorld) {
  this.browser = browser;
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
  this.basicForm = new BasicFormPage(this.page);
});

After(async function (this: CustomWorld) {
  await this.page.close();
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
