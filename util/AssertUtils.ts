export class AssertUtils
{
//comparing the text.
public static assertTrue(actual_val:string,expected_val:string):void
{
    if(actual_val==expected_val)
    {
        console.log(actual_val+ "is matched with" +expected_val);
    }
    else{
        console.log(actual_val+ "is not matched with" +expected_val);
    }

}
}

