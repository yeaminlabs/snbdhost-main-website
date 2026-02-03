import { Client, Account, Databases } from "appwrite";

const client = new Client()
    .setEndpoint("https://tool1.snbdhost.com/v1")
    .setProject("69813dfc003c43c413d3");

const account = new Account(client);
const databases = new Databases(client);

export { client, account, databases };
