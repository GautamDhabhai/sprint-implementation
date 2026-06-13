import test from '../../fixtures/accountCreation.fixture.ts'

test('saveAuth @auth', async ({userLoggedInPage}) => {
    await userLoggedInPage.context().storageState({path: './cookies/auth.json'});
})