import { Given, When, Then } from "@cucumber/cucumber";
import assert from "assert";
import { CustomWorld } from "../support/world";
import { GooglePage } from "../pages/google.page";

Given("I am on the Google home page", async function (this: CustomWorld) {
  const google = new GooglePage(this.page);
  await google.goto();
});

When("I search for {string}", async function (this: CustomWorld, term: string) {
  const google = new GooglePage(this.page);
  await google.searchFor(term);
});

Then("the page title should contain {string}", async function (this: CustomWorld, text: string) {
  const google = new GooglePage(this.page);
  const title = await google.getTitle();
  assert.ok(
    title.toLowerCase().includes(text.toLowerCase()),
    `Expected title "${title}" to contain "${text}"`
  );
});
