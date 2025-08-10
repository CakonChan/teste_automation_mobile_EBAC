import { $ } from '@wdio/globals'

class LoginPage {
    
    get email(){
        return $('id:email')
    }

    get passowrd(){
        //return $('id:password')
        return $('android=new UiSelector().text("Password")')
    }

    get btnLogin(){
        //return $('id:btnLogin').click()
        return $('~Login')
    }

    get btnSignUp(){
        return $('~Sign up')
    }

    async login(email, password){
        await this.email.setValue(email)
        await this.passowrd.setValue(password)
        await this.btnLogin.click()
    }

    async clicarCadastro(){
        await this.btnSignUp.click()
    }
    
}

export default new LoginPage();
