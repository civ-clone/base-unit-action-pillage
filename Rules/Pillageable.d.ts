import Rule from '@civ-clone/core-rule/Rule';
import TileImprovement from '@civ-clone/core-tile-improvement/TileImprovement';
/**
 * Whether a tile improvement can be pillaged besides those the ruleset lists: an add-on's own, say. One rule saying so
 *  is enough.
 */
export declare class Pillageable extends Rule<[TileImprovement], boolean> {}
export default Pillageable;
