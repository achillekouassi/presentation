import { EndpointRequestInit as EndpointRequestInit_1 } from "@vaadin/hilla-frontend";
import client_1 from "./connect-client.default.js";
import type Tableau_1 from "./labo/backend/entities/Tableau.js";
async function delete_1(id: number | undefined, init?: EndpointRequestInit_1): Promise<void> { return client_1.call("TableauService", "delete", { id }, init); }
async function findAll_1(init?: EndpointRequestInit_1): Promise<Array<Tableau_1 | undefined> | undefined> { return client_1.call("TableauService", "findAll", {}, init); }
async function findById_1(id: number | undefined, init?: EndpointRequestInit_1): Promise<Tableau_1 | undefined> { return client_1.call("TableauService", "findById", { id }, init); }
async function save_1(tableau: Tableau_1 | undefined, init?: EndpointRequestInit_1): Promise<Tableau_1 | undefined> { return client_1.call("TableauService", "save", { tableau }, init); }
export { delete_1 as delete, findAll_1 as findAll, findById_1 as findById, save_1 as save };
