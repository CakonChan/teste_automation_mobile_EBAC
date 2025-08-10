import { $ } from '@wdio/globals'

class HomePage {
    
    async openMenu(menu){
        await $(`id:tab-${menu}`).click();
    }

    async clicarIconeListadesejo(){
        await $('id:wishlist').click()
    }

}

export default new HomePage();
