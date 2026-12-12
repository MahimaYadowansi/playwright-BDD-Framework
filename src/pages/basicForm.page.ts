import { Page, Locator } from 'playwright';
import { Environment } from '../config/environment';

export class BasicFormPage{
    readonly page:Page;
    readonly enterName:Locator;
    readonly password: Locator;
    readonly email:Locator;
    readonly phone:Locator;
    readonly tellAboutYourself:Locator;
    readonly submit:Locator;
    readonly successmessage:Locator;
    readonly reset:Locator;
    readonly resetMessage:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.enterName=page.getByPlaceholder("Enter your name");
        this.password=page.getByPlaceholder("Enter password");
        this.email=page.getByPlaceholder("Enter email");
        this.phone=page.getByPlaceholder("Enter phone");
        this.tellAboutYourself=page.getByPlaceholder("Tell us about yourself");
        this.submit=page.getByTestId('form-submit');
        this.successmessage=page.getByText('Form submitted successfully');
        this.reset=page.getByRole('button' , {name:'Reset'});
        this.resetMessage=page.getByText('Form was reset');
    }
  async navigateToForm(): Promise<void>{
    await this.page.goto(`${Environment.baseUrl}/practice#section-1`);
  }

  async name(name:string): Promise<void>{
   await this.enterName.fill('Mahima');
  }

  async enterpassword(name: string): Promise<void>{
    await this.password.fill("Mahima123");

  }

  async enterEmail(name: string):Promise<void>{
   await this.email.fill("mahima@gmail.com");
  }

  async enterPhone(name: string):Promise<void>
  {
    await this.phone.fill("8634567654");
  }

  async enterTellAboutYourself(name: string):Promise<void>
  {
    await this.tellAboutYourself.fill('This is just demo.')
    
  }

  async clickSubmit():Promise<void>{
    await this.submit.click();
  }



  async clickReset():Promise<void>{
    await this.reset.click();
  }

  async getName(): Promise<string> {
    return await this.enterName.inputValue();
  }

}