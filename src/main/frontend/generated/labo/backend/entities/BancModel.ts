import { _getPropertyModel as _getPropertyModel_1, ArrayModel as ArrayModel_1, BooleanModel as BooleanModel_1, makeObjectEmptyValueCreator as makeObjectEmptyValueCreator_1, NotNull as NotNull_1, NumberModel as NumberModel_1, ObjectModel as ObjectModel_1, StringModel as StringModel_1 } from "@vaadin/hilla-lit-form";
import type Banc_1 from "./Banc.js";
import DCUModel_1 from "./DCUModel.js";
import RaspberryModel_1 from "./RaspberryModel.js";
import TableauModel_1 from "./TableauModel.js";
class BancModel<T extends Banc_1 = Banc_1> extends ObjectModel_1<T> {
    static override createEmptyValue = makeObjectEmptyValueCreator_1(BancModel);
    get id(): NumberModel_1 {
        return this[_getPropertyModel_1]("id", (parent, key) => new NumberModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.Id" }], javaType: "java.lang.Long" } }));
    }
    get name(): StringModel_1 {
        return this[_getPropertyModel_1]("name", (parent, key) => new StringModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.String" } }));
    }
    get isOnline(): BooleanModel_1 {
        return this[_getPropertyModel_1]("isOnline", (parent, key) => new BooleanModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.Boolean" } }));
    }
    get raspberry(): RaspberryModel_1 {
        return this[_getPropertyModel_1]("raspberry", (parent, key) => new RaspberryModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.OneToOne" }] } }));
    }
    get dcu(): DCUModel_1 {
        return this[_getPropertyModel_1]("dcu", (parent, key) => new DCUModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.OneToOne" }] } }));
    }
    get tableaux(): ArrayModel_1<TableauModel_1> {
        return this[_getPropertyModel_1]("tableaux", (parent, key) => new ArrayModel_1(parent, key, true, (parent, key) => new TableauModel_1(parent, key, true), { meta: { annotations: [{ name: "jakarta.persistence.OneToMany" }], javaType: "java.util.List" } }));
    }
}
export default BancModel;
