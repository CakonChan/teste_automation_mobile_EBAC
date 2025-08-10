import { $ } from '@wdio/globals'

class CadastroPage {
    
    async telaCadastro(){
        expect( (await $(`id:pageTitle`)).isDisplayed() ).toBeTruthy()
    }

    get primeiroNome(){
        return $('id:firstName')
    }

    get segundoNome(){
        return $('id:lastName')
    }

    get telefone(){
        return $('id:phone')
    }

    get email(){
        return $('id:email')
    }

    get password(){
        return $('id:password')
    }

    get repassword(){
        return $('id:repassword')
    }

    get btnConfirmaCadastro(){
        return $('~Create')
    }

    async cadastro(primeiroNome, segundoNome, telefone, email, password){
        await this.primeiroNome.setValue(primeiroNome)
        await this.segundoNome.setValue(segundoNome)
        await this.telefone.setValue(telefone)
        await this.email.setValue(email)
        await this.password.setValue(password)
        await this.repassword.setValue(password)
        await this.btnConfirmaCadastro.click()
    }

}

export default new CadastroPage();
