import {Given , When , Then} from '@cucumber/cucumber'
import assert from 'node:assert/strict';
import { CustomWorld } from '../support/world';

Given('I am on the basic form page',async function name(this: CustomWorld) {
     await this.basicForm.navigateToForm();
});

Then('the basic form should be visible' , async function name(this:CustomWorld){
 const visible = await this.basicForm.enterName.isVisible();
 assert.ok(visible, "Expected the name field to be visible");
});



When('I enter name {string}' , async function name(this:CustomWorld, name:string) {
 await this.basicForm.name(name);
    
})
When('I enter password {string}', async function (this:CustomWorld, password:string) {
    await this.basicForm.enterpassword(password);
    
})

When(
    'I enter email {string}',async function (this: CustomWorld, email: string) {

        await this.basicForm.enterEmail(email);
    }
);

When(
    'I enter phone {string}',async function (this: CustomWorld, phone: string) {

        await this.basicForm.enterPhone(phone);
    }
);

When(
    'I submit the form',
    async function (this: CustomWorld) {

        await this.basicForm.clickSubmit();
    }
);

Then('the form should show successful submission', async function (this: CustomWorld) {
    const successMessageVisible = await this.basicForm.successmessage.isVisible();
    assert.ok(successMessageVisible, "Expected the 'Form submitted successfully' message to be visible");
})



When(
    'I reset the form',
    async function (this: CustomWorld) {

        await this.basicForm.clickReset();
    }
);

Then('all form fields should be cleared' ,async function (this: CustomWorld){
    const resetMessageVisible=await this.basicForm.resetMessage.isVisible();
    assert.ok(resetMessageVisible ,"Expected the 'Form was Reset' message to be visible")
})


