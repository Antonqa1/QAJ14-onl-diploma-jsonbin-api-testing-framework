import { test as base } from '@playwright/test';
import { Jsonbin } from '../src/jsonbin';

type MyFixtures = {
    binApi: Jsonbin;
};

export const test = base.extend<MyFixtures>({
    binApi: async ({}, use) => {
        const controller =  new Jsonbin();
        await use(controller);
    }
})

export { expect } from '@playwright/test';
