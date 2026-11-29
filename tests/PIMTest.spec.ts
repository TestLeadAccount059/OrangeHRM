//exectuion starts from test case file.
import {test,Page,Browser,Locator, FrameLocator} from "@playwright/test";
import "../base/BaseTest";//to excute the login set up and closing setup.
import { LoginPage } from "../pages/LoginPage";
import { AssertUtils } from "../util/AssertUtils";
import { Commonutils } from "../util/CommonUtils";
import { PIMPage } from "../pages/PIMPage";
import configData from "../config/configData.json";


//create object for pim page and login page
let LoginPage_ref: LoginPage=new LoginPage();
let pimPage_ref: PIMPage = new PIMPage();


/*----------------------------------------------------------*/
test("AddEmp then Verify",async()=>
{

    LoginPage_ref.login();
//await page.waitForTimeout(3000);
  await AssertUtils.assertTrue(await Commonutils.getElementtext(LoginPage_ref.getWelcomepage()),"Welcome selenium");
  
//move hoveing on the pim module.
await Commonutils.moveToElement(pimPage_ref.getPim_method());


//click on the addEmploye in pim module.
await Commonutils.clickElement(pimPage_ref.getaddEmp());

//get the frame
//await pimPage_ref.getFrame();

//identify frame.swicting to frame.
let pimFrame:FrameLocator= await Commonutils.switchToFrameUsingIdorName(pimPage_ref.getFrame());

 console.log("before  Identify the text");
//identify the text and Verify the text inside the frame .act==exp text
  //await AssertUtils.assertTrue(await Commonutils.getElementtextInFrame(pimFrame, pimPage_ref.getPimEmpText()),"PIM : Add Employee");

  await AssertUtils.assertTrue( await Commonutils.getElementTextInFrame(pimFrame,pimPage_ref.getPimEmpText() ),"PIM : Add Employee");

 console.log("after  Identify the text");
await Commonutils.enterValuePIMFrame(pimFrame,pimPage_ref.getFirstName(),configData.firstname);//"input[name='txtUserName']","selenium";

await Commonutils.enterValuePIMFrame(pimFrame,pimPage_ref.getLastName(),configData.lastname);//"input[name='txtUserName']","selenium";


});