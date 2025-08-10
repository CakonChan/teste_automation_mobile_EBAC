import { expect, driver } from '@wdio/globals'
import homePage from '../pageobjects/home.page.js'
import loginPage from '../pageobjects/login.page.js'
import profilePage from '../pageobjects/profile.page.js'
import desejoPage from '../pageobjects/desejo.page.js'
import cadastroPage from '../pageobjects/cadastro.page.js'

describe('Meu Cadastro', () => {
    it('Entrar no Sign Up para Cadastrar novo cliente', async () => {
        
        await homePage.clicarIconeListadesejo()

        await loginPage.clicarCadastro()

        await cadastroPage.cadastro(
            'Ronaldinhos99',
            'Lendas99',
            '98745631299',
            'ronaldinhos99_JR@gmail.com',
            'senhaCorretaAleatoria_1'
        )

        await homePage.clicarIconeListadesejo()

        await desejoPage.voltar()

        await homePage.openMenu('profile')

        expect( (await profilePage.profileName('Ronaldinhos99')).isDisplayed() ).toBeTruthy()

        await profilePage.saidaUsuario()
    })
})

