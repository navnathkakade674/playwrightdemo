import {Page, Locator} from '@playwright/test'

 export class DashboardPage{
    readonly page:Page;
    readonly image:Locator;


    // assign the locator value by using constructor
    constructor(page:Page)
    {
     this.page=page;
     this.image=page.locator("img[alt='client brand banner']");
    
    }

}

