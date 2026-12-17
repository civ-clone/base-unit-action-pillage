import Pillageable from '../Rules/Pillageable';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import TileImprovement from '@civ-clone/core-tile-improvement/TileImprovement';

/**
 * Whether an improvement can be pillaged: one the ruleset lists (`listed`), or one a `Pillageable` rule in `ruleRegistry`
 *  says can be. For base-unit-action-rules' `pillageCriteria` and for `pillageTarget`, so both agree.
 */
export const mayBePillaged =
  (
    ruleRegistry: RuleRegistry,
    listed: (improvement: TileImprovement) => boolean
  ) =>
  (improvement: TileImprovement): boolean =>
    listed(improvement) ||
    ruleRegistry.process(Pillageable, improvement).some(Boolean);

export default mayBePillaged;
