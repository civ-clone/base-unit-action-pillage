import Rule from '@civ-clone/core-rule/Rule';
import Tile from '@civ-clone/core-world/Tile';
import TileImprovement from '@civ-clone/core-tile-improvement/TileImprovement';
import Unit from '@civ-clone/core-unit/Unit';
/**
 * What comes of a unit pillaging an improvement, gold for its player say, while it's still on the tile: the `Pillaged`
 *  rules, which don't know the unit, then take it off.
 */
export declare class PillagedBy extends Rule<
  [Unit, Tile, TileImprovement],
  void
> {}
export default PillagedBy;
