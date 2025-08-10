import allure from 'allure-commandline';

export const config = {
    /*
    runner: 'local',
    port: 4723,
    */
    
    user: '',
    key: '',
    hostname: 'ondemand.us-west-1.saucelabs.com',
    port: 443,
    baseUrl: 'wd/hub',
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [
    ],
    maxInstances: 1,
    capabilities: [
        /*
        {
            platformName: 'Android',
            //browserName: 'Chrome',
            'appium:deviceName': 'emulator-5554',
            'appium:automationName': 'UiAutomator2',
            'appium:app': `${process.cwd()}\\app\\apks\\universal.apk`,
            'appium:appWaitActivity:': '.MainActivity',
            'appium:disableIdLocatorAutocompletion': true,
            'appium:appPackage:': 'br.com.lojaebac',
            'appium:appActivity:': 'br.com.lojaebac.MainActivity'
        }
        */
        
        {
            platformName: 'Android',
            'appium:app': 'storage:filename=ebacshop.aab',
            'appium:deviceName': 'Samsung.*',
            'appium:automationName': 'UiAutomator2',
            'appium:noReset' : false,
            'sauce:options': {
                build: 'appium-build-teste-ebacshop',
                name: 'EBAC Shop Test>',
                deviceOrientation: 'PORTRAIT',
            },
        }
        
    ],
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 18000,
    connectionRetryTimeout: 180000,
    connectionRetryCount: 3,
    services: ['appium', 'visual'],
    framework: 'mocha',
    reporters: ['spec',
    ['allure', {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false
        }
    ],
    ],
    mochaOpts: {
        ui: 'bdd',
        timeout: 80000
    },
    afterTest: async function(test, context) {
        try {
            if (typeof driver !== 'undefined') {
                await driver.takeScreenshot();
            } else {
                await browser.takeScreenshot();
            }
        } catch (err) {
            console.warn('Falha ao tirar screenshot:', err);
        }
    },                          
    onComplete: function() {
        const reportError = new Error('Could not generate Allure report')
        const generation = allure(['generate', 'allure-results', '--clean'])
        return new Promise((resolve, reject) => {
            const generationTimeout = setTimeout(
                () => reject(reportError),
                5000)

            generation.on('exit', function(exitCode) {
                clearTimeout(generationTimeout)

                if (exitCode !== 0) {
                    return reject(reportError)
                }

                console.log('Allure report successfully generated')
                resolve()
            })
        })
    }
}