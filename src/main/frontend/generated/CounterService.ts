import { EndpointRequestInit as EndpointRequestInit_1 } from "@vaadin/hilla-frontend";
import client_1 from "./connect-client.default.js";
import type Counter_1 from "./labo/backend/entities/Counter.js";
async function addCounterToTableau_1(tableauId: number | undefined, counter: Counter_1 | undefined, init?: EndpointRequestInit_1): Promise<Counter_1 | undefined> { return client_1.call("CounterService", "addCounterToTableau", { tableauId, counter }, init); }
async function delete_1(id: number | undefined, init?: EndpointRequestInit_1): Promise<void> { return client_1.call("CounterService", "delete", { id }, init); }
async function findAll_1(init?: EndpointRequestInit_1): Promise<Array<Counter_1 | undefined> | undefined> { return client_1.call("CounterService", "findAll", {}, init); }
async function removeCounterFromTableau_1(counterId: number | undefined, init?: EndpointRequestInit_1): Promise<void> { return client_1.call("CounterService", "removeCounterFromTableau", { counterId }, init); }
async function save_1(counter: Counter_1 | undefined, init?: EndpointRequestInit_1): Promise<Counter_1 | undefined> { return client_1.call("CounterService", "save", { counter }, init); }
export { addCounterToTableau_1 as addCounterToTableau, delete_1 as delete, findAll_1 as findAll, removeCounterFromTableau_1 as removeCounterFromTableau, save_1 as save };
