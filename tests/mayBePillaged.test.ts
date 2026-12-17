import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import Pillageable from '../Rules/Pillageable';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import TileImprovement from '@civ-clone/core-tile-improvement/TileImprovement';
import { expect } from 'chai';
import mayBePillaged from '../lib/mayBePillaged';

class Road extends TileImprovement {}
class Camp extends TileImprovement {}
class Pollution extends TileImprovement {}

describe('mayBePillaged', (): void => {
  const of = (Type: typeof TileImprovement): TileImprovement =>
      Object.create(Type.prototype),
    listed = (improvement: TileImprovement): boolean =>
      improvement instanceof Road;

  it('should be the ruleset’s list with no rule', (): void => {
    const may = mayBePillaged(new RuleRegistry(), listed);

    expect([Road, Camp, Pollution].map((Type) => may(of(Type)))).to.eql([
      true,
      false,
      false,
    ]);
  });

  it('should take what a rule adds, as soon as it is registered', (): void => {
    const rules = new RuleRegistry(),
      may = mayBePillaged(rules, listed);

    rules.register(
      new Pillageable(
        new Criterion(
          (improvement: TileImprovement): boolean => improvement instanceof Camp
        ),
        new Effect((): boolean => true)
      )
    );

    expect([Road, Camp, Pollution].map((Type) => may(of(Type)))).to.eql([
      true,
      true,
      false,
    ]);
  });
});
