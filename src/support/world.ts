import { setWorldConstructor, World, IWorldOptions } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page } from "playwright";
import { BasicFormPage } from "../pages/basicForm.page";
import { ButtonInteraction } from "../pages/Button-Interactions.page";

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  basicForm!: BasicFormPage;
  buttonInteraction!: ButtonInteraction;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
