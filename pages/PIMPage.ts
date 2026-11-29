// this the class need to create variable and method for each element.
export class PIMPage{
  
//variables
private by_pim:string ="xpath=//li[@id='pim']";

//Add employee
private by_addEmp:string="xpath=//*[@id='pim']/ul/li[2]/a";

//switch to frame 
private by_iframe:string = "iframe[name='rightMenu']";

private by_pim_addemp:string = "xpath=//li[text()='PIM : Add Employee']";


  private by_firstName:string = "xpath=//input[@id='txtEmpFirstName']";
  private by_lastName:string = "xpath=//input[@id='txtEmpLastName']";
  private by_save:string = "xpath=//input[@id='btnEdit']";
  private by_edit:string = "xpath=//input[@id='btnEditPers']";
  private by_chkSmoker:string = "xpath=//input[@id='chkSmokeFlag']";
  private by_back:string = "xpath=//input[@class='backbutton']";

  private by_searchByDropdown:string = "xpath=//select[@id='loc_code']";
  private by_searchFor:string = "xpath=//input[@id='loc_name']";
  private by_searchButton:string = "xpath=//*[@id='standardView']/div[2]/input[2]";
  private by_employeeName:string = "xpath=//a[contains(text(),'Hanu')]";

//method
getPim_test():string
{
    return this.by_pim;//"xpath=//li[@id='pim']"
}

getaddEmp():string
{
return this.by_addEmp;//"xpath=//li[@id='pim']"
}

getFrame():string
{
    return this.by_iframe;
}

getPimEmpText():string{
    return this.by_pim_addemp;
}

getFirstName():string{
    return this.by_firstName;
}

getLastName():string{
    return this.by_lastName;
}

}
