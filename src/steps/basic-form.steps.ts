import {Given , When , Then} from '@cucumber/cucumber'
import assert from 'node:assert/strict';
import { CustomWorld } from '../support/world';
import { Logger } from '../utils/logger';

Given('I am on the basic form page',async function name(this: CustomWorld) {
     Logger.info('Navigating to the basic form page');
     await this.basicForm.navigateToForm();
});

Then('the basic form should be visible' , async function name(this:CustomWorld){
 const visible = await this.basicForm.enterName.isVisible();
 assert.ok(visible, "Expected the name field to be visible");
});



When('I enter name {string}' , async function name(this:CustomWorld, name:string) {
 Logger.info(`Entering name: "${name}"`);
 await this.basicForm.name(name);

})
When('I enter password {string}', async function (this:CustomWorld, password:string) {
    Logger.info('Entering password');
    await this.basicForm.enterpassword(password);

})

When(
    'I enter email {string}',async function (this: CustomWorld, email: string) {

        Logger.info(`Entering email: "${email}"`);
        await this.basicForm.enterEmail(email);
    }
);

When(
    'I enter phone {string}',async function (this: CustomWorld, phone: string) {

        Logger.info(`Entering phone: "${phone}"`);
        await this.basicForm.enterPhone(phone);
    }
);

When(
    'I submit the form',
    async function (this: CustomWorld) {

        Logger.info('Submitting the form');
        await this.basicForm.clickSubmit();
    }
);

Then('the form should show successful submission', async function (this: CustomWorld) {
    const successMessageVisible = await this.basicForm.successmessage.isVisible();
    Logger.info(`Form submitted successfully message visible: ${successMessageVisible}`);
    assert.ok(successMessageVisible, "Expected the 'Form submitted successfully' message to be visible");
})



When(
    'I reset the form',
    async function (this: CustomWorld) {

        Logger.info('Resetting the form');
        await this.basicForm.clickReset();
    }
);

Then('all form fields should be cleared' ,async function (this: CustomWorld){
    const resetMessageVisible=await this.basicForm.resetMessage.isVisible();
    Logger.info(`Form reset message visible: ${resetMessageVisible}`);
    assert.ok(resetMessageVisible ,"Expected the 'Form was Reset' message to be visible")
})


