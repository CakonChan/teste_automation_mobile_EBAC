import { $ } from '@wdio/globals'

class ProfilePage {
    
    async profileName(name){
        return await $(`//android.widget.TextView[@text="${name}"]`)
    }

    async saidaUsuario(){
        return $('~Logout').click()
    }

}

export default new ProfilePage();