import { EndpointRequestInit as EndpointRequestInit_1 } from "@vaadin/hilla-frontend";
import client_1 from "./connect-client.default.js";
import type DCU_1 from "./labo/backend/entities/DCU.js";
async function delete_1(id: number | undefined, init?: EndpointRequestInit_1): Promise<void> { return client_1.call("DCUService", "delete", { id }, init); }
async function findAll_1(init?: EndpointRequestInit_1): Promise<Array<DCU_1 | undefined> | undefined> { return client_1.call("DCUService", "findAll", {}, init); }
async function save_1(dcu: DCU_1 | undefined, init?: EndpointRequestInit_1): Promise<DCU_1 | undefined> { return client_1.call("DCUService", "save", { dcu }, init); }
export { delete_1 as delete, findAll_1 as findAll, save_1 as save };
