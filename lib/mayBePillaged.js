"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mayBePillaged = void 0;
const Pillageable_1 = require("../Rules/Pillageable");
/**
 * Whether an improvement can be pillaged: one the ruleset lists (`listed`), or one a `Pillageable` rule in `ruleRegistry`
 *  says can be. For base-unit-action-rules' `pillageCriteria` and for `pillageTarget`, so both agree.
 */
const mayBePillaged = (ruleRegistry, listed) => (improvement) => listed(improvement) ||
    ruleRegistry.process(Pillageable_1.default, improvement).some(Boolean);
exports.mayBePillaged = mayBePillaged;
exports.default = exports.mayBePillaged;
//# sourceMappingURL=mayBePillaged.js.map