import { $, expect } from '@wdio/globals'

class DesejoPage {
    
    async voltar(){
        await $('android=new UiSelector().resourceId("back")').click()
    }
    
}

export default new DesejoPage();