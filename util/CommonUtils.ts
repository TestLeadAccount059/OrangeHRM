// common utill class have all the common actions/methods.
//common util is a super class.
// all the methods in commonutills should be static
import { Browser, chromium, firefox, FrameLocator, Locator, Page } from "@playwright/test";
import configData from "../config/configData.json";

export class Commonutils
{

     static browser:Browser;//static variable ,we declare as static so that we can acces using  this key word we can access static variable into static method directly.
     static page:Page;

//static method .   
static async startBrowser():Promise<void>
{
    try
    {

        let browser:string=configData.browser;//Browser name
        //launch the browser.
        switch(browser){

         case "firefox":
              this.browser=await firefox.launch({headless:false});
             // this.page = await this.browser.newPage();
   
         break;
         case "chrome":
              this.browser=await chromium.launch({channel:'chrome',headless:false});
              //this.page = await this.browser.newPage();
          
         break;
         case "edge":
          this.browser=await chromium.launch({channel:'msedge',headless:false});
          break;
         default:
          console.log("launching the browser Failed");
          break;

        }
         this.page = await this.browser.newPage();

         await this.page.goto(configData.url);

    }
    catch(error:any)
    {
    console.log("Failed to start browser:"+error.message);
    }
}

public static async enterValue(selector: string, value: string):Promise<void>
{
  try
  {
    await (await this.findelement(selector)).fill(value);//here we are identify the username then entering the user name.
  }
  catch(error:any)
  {
    //AssertUtils.assertFalse(error.message);
  }
}

public static async enterValuePIMFrame(pimFrame:FrameLocator,selector:string,value: string):Promise<void>
{
  try{
       await pimFrame.locator(selector).fill(value);
      }
  catch(error:any)
  {

  }

}



public static async findelement(selector:string):Promise<Locator>
{
   let element:Locator=null as any;
   try
   {
   element =  this.page.locator(selector);
   }
   catch(error:any)
   {
   // AssertUtils.assertFalse(error.message);
   }   
   return element;
}


///clickElrememt


public static async clickElement(selector:string):Promise<void>
{
try{
//await page.locator(selector).click();

await (await this.findelement(selector)).click();

}
catch(error:any)
{

}
}
/////////////////////////////////////////////

public static async getElementtext(selector:string):Promise<string>
{
  let text:string | null="";
try{
 
  //let element_text:string | null =await this.page.locator(selector).textContent();//Welcome Selenium
  let element_text:string | null =await (await this.findelement(selector)).textContent();

  if(element_text!=null)
  {
      text=element_text;
      console.log("getWelcomepage text:"+element_text);
  }
  else{

  }
   }
catch(error:any)
  {

  }
  return text ;
}

/*public static async getElementtextInFrame(pimFrame:FrameLocator,selector:string):Promise<string>
{
   let text:string="";
    let frameText:string | null="";
   
  try{
        frameText =await (await pimFrame.locator(selector)).textContent();
        console.log("frame content:"+frameText);
      if(frameText!=null)
      {
         text=frameText;
      }
      
      }
  catch(error:any)
  {

  }
    console.log("TEXT:"+text);
  return text;

}*/

/*public static async getElementtextInFrame(
    pimFrame: FrameLocator,
    selector: string
): Promise<string> {

    let text: string = "";
    let frameText: string | null = null;

    try {
        frameText = await pimFrame.locator(selector).textContent();

        if (frameText !== null) {
            text = frameText;
        }

        console.log("TEXT: " + text);

    } catch (error: any) {
        console.log("Error while getting frame text: " + error.message);
    }

    return text;
}*/

public static async moveToElement(selector:string):Promise<void>
{

  try{
     await (await this.findelement(selector)).hover();
     console.log("Mousehover");
     }
  catch(error:any)
  {

  }

}

public static async switchToFrameUsingIdorName(selector:string):Promise<FrameLocator>
{
   
  let frame:FrameLocator=null as any;
  try{
     frame= this.page.frameLocator(selector);
    
     }
  catch(error:any)
     {
      console.log("Failed to switch to frame: "+error.message);
     }
 console.log("Identify the Frame");
     return frame;

}
static async getElementTextInFrame(pimFrame: FrameLocator,selector:string):Promise<string>
{
   let text: string | null="";
   let pageText: string | null="";

    try
    {
           pageText =  await pimFrame.locator(selector).textContent();//PIM : Add Employee
          console.log(pageText);
          if(pageText!=null)
          {
              text = pageText; //PIM : Add Employee
              console.log(text);
          }

        }catch(error: any)
    {
    //  AssertUtil.assertFalse(error.message);
    }


    return text;//PIM : Add Employee
}


}
