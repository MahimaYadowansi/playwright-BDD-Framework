import{Page , Locator} from 'playwright'
import { Environment } from '../config/environment';

export class ButtonInteraction{
    readonly page:Page;
    readonly singleClickBtn:Locator;
    readonly singleClickMsgAfter:Locator;
    readonly singleClickMsgBefore:Locator;
    readonly doubleClickBtn:Locator;
    readonly doubleClickMsgAfter:Locator;
    readonly doubleClickMsgBefore:Locator;
    readonly rightClickBtn:Locator;
    readonly rightClickMsgAfter:Locator;
    readonly rightClickMsgBefore:Locator;
    readonly disabledBtn:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.singleClickBtn=page.getByTestId('single-click-btn');
        this.singleClickMsgAfter=page.getByTestId('single-click-result');
        this.singleClickMsgBefore=page.getByText('No click yet');
        this.doubleClickBtn=page.getByTestId('double-click-btn');
        this.doubleClickMsgAfter=page.getByTestId('double-click-result');
        this.doubleClickMsgBefore=page.getByText('Not double-clicked')
        this.rightClickMsgAfter=page.getByTestId('right-click-result');
        this.rightClickMsgBefore=page.getByText('Not right-clicked')
        this.rightClickBtn=page.getByTestId('right-click-btn');
        this.disabledBtn=page.getByTestId('disabled-btn');

    }
  async navigateSection2():Promise<void>
  {
    await this.page.goto(`${Environment.baseUrl}/practice#section-2`)
  }

    async clickSingleBtn(): Promise<void>
    {
        await this.singleClickBtn.click();
    }



    async clickDoubleBtn():Promise<void>
    {
        await this.doubleClickBtn.dblclick();
    }

    async clickRightBtn():Promise<void>
    {
        await this.rightClickBtn.click({button:'right'});
    }

    async clickDisableBtn():Promise<void>
    {
        await this.disabledBtn.click();
    }

}