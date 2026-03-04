import {baseUrl} from "./env-jsonbin";
import {key} from "./tokens";


export class Jsonbin {
    private objectsUrl = `${baseUrl}/b`;
    private masterKey = key;

    async createBin(newObj: object, isPrivate: boolean) {
        const response = await fetch(this.objectsUrl, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "X-Master-Key": this.masterKey,
                "X-Bin-Private": String(isPrivate)
            },
            body: JSON.stringify(newObj)
        });

        return {
            status: response.status,
            body: await response.json()
        }
    }

    async readBin(binID: string, version: number | string = '', meta: boolean = true) {
        let route: string;

        if (version) {
            route = `${binID}/${version}`;
        } else {
            route = `${binID}`;
        }
        const url = `${this.objectsUrl}/${route}?meta=${meta}`;
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                "X-Master-Key": this.masterKey,
                "X-Bin-Meta": String(meta)
            },
        });

        return {
            status: response.status,
            body: await response.json()
        }
    }

    async updateBin(binID: string, updatedObj: object) {
        const url = `${this.objectsUrl}/${binID}`;
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json",
                "X-Master-Key": this.masterKey
            },
            body: JSON.stringify(updatedObj)
        });

        return {
            status: response.status,
            body: await response.json()
        }
    }

    async deleteBin(binID: string) {
        const url = `${this.objectsUrl}/${binID}`;
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                "X-Master-Key": this.masterKey
            },
        });

        return {
            status: response.status,
            body: await response.json()
        }
    }
}
