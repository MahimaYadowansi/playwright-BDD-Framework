import { Given, When, Then } from '@cucumber/cucumber'
import assert from 'node:assert/strict';
import { CustomWorld } from '../support/world';
import { Logger } from '../utils/logger';

// Background: Given I am on section 2
Given('I am on section 2', async function (this: CustomWorld) {
    Logger.info('Navigating to section 2 (Button Interactions)');
    await this.buttonInteraction.navigateSection2();
});

// Scenario: Verify section 2 - Button Interactions is displayed
Then('Button Interactions is visible', async function (this: CustomWorld) {
    const currentUrl = this.page.url();
    assert.strictEqual(currentUrl, 'https://www.sreenidhirajakrishnan.com/practice#section-2');
});

// Scenario: Single click button is displayed
Then('single click button is visible', async function (this: CustomWorld) {
    const visible = await this.buttonInteraction.singleClickBtn.isVisible();
    assert.ok(visible, 'Expected the single click button to be visible');
});

// Scenario: Verify message when single click button is not clicked
// Scenario: Verify single click is functional (before + after message check)
Then('the single click message should show {string}', async function (this: CustomWorld, expected: string) {
    const text = await this.buttonInteraction.singleClickMsgAfter.textContent();
    Logger.info(`Single click message is currently: "${text?.trim()}" (expected: "${expected}")`);
    assert.strictEqual(text?.trim(), expected);
});

// Scenario: Verify single click is functional
When('I click the single click button', async function (this: CustomWorld) {
    Logger.info('Clicking the single click button');
    await this.buttonInteraction.clickSingleBtn();
});

// Scenario: Double click button is displayed
Then('double click button is visible', async function (this: CustomWorld) {
    const visible = await this.buttonInteraction.doubleClickBtn.isVisible();
    assert.ok(visible, 'Expected the double click button to be visible');
});

// Scenario: Verify message when double click button is not clicked
// Scenario: Verify double click is functional (before + after message check)
Then('the double click message should show {string}', async function (this: CustomWorld, expected: string) {
    const text = await this.buttonInteraction.doubleClickMsgAfter.textContent();
    Logger.info(`Double click message is currently: "${text?.trim()}" (expected: "${expected}")`);
    assert.strictEqual(text?.trim(), expected);
});

// Scenario: Verify double click is functional
When('I double click the button', async function (this: CustomWorld) {
    Logger.info('Double-clicking the button');
    await this.buttonInteraction.clickDoubleBtn();
});

// Scenario: Right click button is displayed
Then('right click button is visible', async function (this: CustomWorld) {
    const visible = await this.buttonInteraction.rightClickBtn.isVisible();
    assert.ok(visible, 'Expected the right click button to be visible');
});

// Scenario: Verify message when right click button is not clicked
// Scenario: Verify right click is functional (before + after message check)
Then('the right click message should show {string}', async function (this: CustomWorld, expected: string) {
    const text = await this.buttonInteraction.rightClickMsgAfter.textContent();
    Logger.info(`Right click message is currently: "${text?.trim()}" (expected: "${expected}")`);
    assert.strictEqual(text?.trim(), expected);
});

// Scenario: Verify right click is functional
When('I right click the button', async function (this: CustomWorld) {
    Logger.info('Right-clicking the button');
    await this.buttonInteraction.clickRightBtn();
});

// Scenario: Verify message when button is disabled
Then('the disabled button should not be clickable', async function (this: CustomWorld) {
    const isEnabled = await this.buttonInteraction.disabledBtn.isEnabled();
    assert.strictEqual(isEnabled, false, 'Expected the disabled button to not be enabled');
});
