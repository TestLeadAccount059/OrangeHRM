import { test } from '@playwright/test';
import { Commonutils } from '../util/CommonUtils';

//this is the login set and close setup before we run remaing test case first need to run before all then test  cases then after all.
//async arrow function for login
test.beforeAll
(async () => {

await Commonutils.startBrowser ()

});

//async arrow function for logout
test.afterAll
(async () => {


});
