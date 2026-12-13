import { Before, After, BeforeAll, AfterAll, setDefaultTimeout, ITestCaseHookParameter } from "@cucumber/cucumber";
import { chromium, Browser } from "playwright";
import { CustomWorld } from "./world";
import { Environment } from "../config/environment";
import { BasicFormPage } from "../pages/basicForm.page";
import {ButtonInteraction} from "../pages/Button-Interactions.page";
import { Logger } from "../utils/logger";

setDefaultTimeout(30 * 1000);

let browser: Browser;

BeforeAll(async function () {
  Logger.info("Launching browser");
  browser = await chromium.launch({ headless: Environment.headless === "true" });
});

Before(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  Logger.info(`Starting scenario: ${scenario.pickle.name}`);
  this.browser = browser;
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
  this.basicForm = new BasicFormPage(this.page);
  this.buttonInteraction=new ButtonInteraction(this.page);
});

After(async function (this: CustomWorld, scenario: ITestCaseHookParameter) {
  Logger.info(`Finished scenario: ${scenario.pickle.name} - status: ${scenario.result?.status}`);
  await this.page.close();
  await this.context.close();
});

AfterAll(async function () {
  Logger.info("Closing browser");
  await browser.close();
});
