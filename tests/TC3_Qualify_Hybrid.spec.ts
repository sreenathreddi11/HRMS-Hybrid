import {test} from '@playwright/test'
import { General } from '../lib/General'
test("TC3-Qualification Add Flow", async({page})=>{

    let Generalobj = new General(page)
    await Generalobj.openapp()
     await Generalobj.login()
    await Generalobj.Hover()
    await Generalobj.Add()


})