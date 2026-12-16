import {test} from '@playwright/test'
import { General } from '../lib/General'

test('TC1 - Login', async({page})=>{
let Generalobj = new General(page)
await Generalobj.openapp()
await Generalobj.login()
})