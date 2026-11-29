import { Commonutils } from "../util/CommonUtils";
import configData from "../config/configData.json";
//import "../config/configData.json";

//here in page class all the pages classes are created
export class LoginPage
{
    
    
    //private is given for variable only to get accessed within the loginpage file.
    //every element will have a variable and a method.

    //username element and locators
    private by_username="input[name='txtUserName']";

    //password element
    private by_password="input[name='txtPassword']";

    //login button element
    private by_loginElement="input[name='Submit']";

    //welcome page text element
    private by_welcomepage="xpath=//li[text()='Welcome selenium']";

    //method for username
    getUsername():string
    {
        return this.by_username;//"input[name='txtUserName']"
    }

    //method for password
    getPassword():string
    {
        return this.by_password;//input[name='txtPassword']
    }

    //method for clickelement
    getSignin():string
    {
        return this.by_loginElement;//"input[name='Submit']"
    }

    //method for welcome text 

    getWelcomepage():string
    {
        return this.by_welcomepage;//"xpath=//li[text()='Welcome selenium']"
    }
 
    //////////////////////////////////




//login method to identify and enter the user name,password and login button.
async login():Promise<void>{
    
await Commonutils.enterValue(this.getUsername(),configData.username);//"input[name='txtUserName']","selenium";

await Commonutils.enterValue(this.getPassword(),configData.password);//"input[name='txtPassword']","selenium";

await Commonutils.clickElement(this.getSignin());//"input[name='Submit']"
}


}