import { test, expect } from '../custom-fixtures/fixture_for_api';

test.describe('Api tests', () => {
  const newObj = {
    name: "iphone 17 pro",
    amount: 10,
    price: "$1500"
  }
  const updatedObj = {
    name: "iphone 17 pro",
    amount: 10,
    price: "$2500"
  }
  let accForBins: string;

  test.afterEach(async ({ binApi }) => {
    if (accForBins) {
      await binApi.deleteBin(accForBins);
      accForBins = '';
    }
  });

  test.describe('Tests for create bin', () => {
    test('Check that user can create bin', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      expect(newProduct.status).toBe(200);
      expect(newProduct.body.record.name).toBe("iphone 17 pro");
    });

    test('Check that user can create bin with private state', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      expect(newProduct.status).toBe(200);
      expect(newProduct.body.metadata.private).toBe(true);
    });

    test('Check that created bin has a value in the createdAt field', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      expect(newProduct.status).toBe(200);
      expect(newProduct.body.metadata.createdAt).toBeDefined();
    });

    test('Check that created bin has an ID', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      expect(newProduct.status).toBe(200);
      expect(newProduct.body.metadata.id).toBeDefined();
    });

    test('Check that API can accept an empty object', async ({binApi}) => {
      const emptyObj = {};
      const newProduct = await binApi.createBin(emptyObj, true);
      accForBins = newProduct.body?.metadata?.id;
      expect(newProduct.status).toBe(400);
      expect(newProduct.body.message).toBe("Bin cannot be blank");
    });
  });

  test.describe('Tests for read bin', () => {
    test('Check that user can read name for created bin', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const readInfo = await binApi.readBin(accForBins);
      expect(readInfo.status).toBe(200);
      expect(readInfo.body.record.name).toBe("iphone 17 pro");
    });

    test('Check that user can read latest version', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const readInfo = await binApi.readBin(accForBins,"latest");
      expect(readInfo.status).toBe(200);
      expect(readInfo.body.metadata.id).toBe(accForBins);
    });

    test('Check that user can use url without meta data', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const readInfo = await binApi.readBin(accForBins,"", false);
      expect(readInfo.status).toBe(200);
      expect(readInfo.body.metadata).toBeUndefined();
    });

    test('Check that 404 is displayed if user tries to find none existing bin', async ({binApi}) => {
      const readInfo = await binApi.readBin("1122","", false);
      expect(readInfo.status).toBe(400);
      expect(readInfo.body.message).toBe("Invalid Bin Id provided");
    });

    test('Check that can read price for bin', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const readInfo = await binApi.readBin(accForBins);
      expect(readInfo.status).toBe(200);
      expect(readInfo.body.record.price).toBe("$1500");
    });
  });

  test.describe('Tests for update bin', () => {
    test('Check that user can update bin', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const updatedInfo = await binApi.updateBin(accForBins,updatedObj);
      expect(updatedInfo.status).toBe(200);
      expect(updatedInfo.body.record.price).toBe("$2500");
    });

    test('Check that structure can be updated', async ({binApi}) => {
      const structuredData = {
        firstname: "Anton",
        lastname: "Klimko"
      };
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const updatedInfo = await binApi.updateBin(accForBins,structuredData);
      expect(updatedInfo.status).toBe(200);
      expect(updatedInfo.body.record.firstname).toBe("Anton");
      expect(updatedInfo.body.record.lastname).toBe("Klimko");
      expect(updatedInfo.body.record.name).toBeUndefined();
    });

    test('Get 400 when updating with empty body', async ({binApi}) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const updatedInfo = await binApi.updateBin(accForBins, {});
      expect(updatedInfo.status).toBe(400);
      expect(updatedInfo.body.message).toBe("Bin cannot be blank");
    });

    test('Get 400 when updating non-existing ID', async ({binApi}) => {
      const updatedInfo = await binApi.updateBin("1122", {});
      expect(updatedInfo.status).toBe(400);
      expect(updatedInfo.body.message).toBe("Invalid Bin Id provided");
    });

    test('Check that user can change data type for fields', async ({binApi}) => {
      const changedData = {
        name: "iphone 17 pro",
        amount: "Out of stock",
        price: "$2500"
      };
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
      const updatedInfo = await binApi.updateBin(accForBins,changedData);
      expect(updatedInfo.status).toBe(200);
      expect(updatedInfo.body.record.amount).toBe("Out of stock");
    });
  });

  test.describe('Tests for delete bin', () => {

    test.beforeEach(async ({ binApi }) => {
      const newProduct = await binApi.createBin(newObj, true);
      accForBins = newProduct.body.metadata.id;
    });

    test('Check that user can delete bin', async ({binApi}) => {
      const deleteBin = await binApi.deleteBin(accForBins);
      expect(deleteBin.status).toBe(200);
      expect(deleteBin.body.message).toBe("Bin deleted successfully");
      accForBins = '';
    });

    test('Check that user cannot find deleted bin', async ({binApi}) => {
      await binApi.deleteBin(accForBins);
      const readInfo = await binApi.readBin(accForBins);
      expect(readInfo.status).toBe(404);
      expect(readInfo.body.message).toBe("Bin not found or it doesn't belong to your account");
      accForBins = '';
    });

    test('Check that user cannot delete bin with an invalid id bin', async ({binApi}) => {
      const deletedInfo = await binApi.deleteBin("1122");
      expect(deletedInfo.status).toBe(400);
      expect(deletedInfo.body.message).toBe("Invalid Bin Id provided");
      accForBins = '';
    });

    test('Check that user cannot delete bin twice', async ({binApi}) => {
      const firstDelete = await binApi.deleteBin(accForBins);
      expect(firstDelete.status).toBe(200);
      const secondDelete = await binApi.deleteBin(accForBins);
      expect(secondDelete.status).toBe(404);
      expect(secondDelete.body.message).toBe("Bin not found or it doesn't belong to your account");
      accForBins = '';
    });
  });
});
