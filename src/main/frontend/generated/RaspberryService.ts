import { EndpointRequestInit as EndpointRequestInit_1 } from "@vaadin/hilla-frontend";
import client_1 from "./connect-client.default.js";
import type Raspberry_1 from "./labo/backend/entities/Raspberry.js";
async function delete_1(id: number | undefined, init?: EndpointRequestInit_1): Promise<void> { return client_1.call("RaspberryService", "delete", { id }, init); }
async function findAll_1(init?: EndpointRequestInit_1): Promise<Array<Raspberry_1 | undefined> | undefined> { return client_1.call("RaspberryService", "findAll", {}, init); }
async function save_1(raspberry: Raspberry_1 | undefined, init?: EndpointRequestInit_1): Promise<Raspberry_1 | undefined> { return client_1.call("RaspberryService", "save", { raspberry }, init); }
export { delete_1 as delete, findAll_1 as findAll, save_1 as save };
