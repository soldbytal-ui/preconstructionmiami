import test from 'node:test';
import assert from 'node:assert/strict';
import { closingCosts, countyAt, deedTax, intangibleTax, mortgageStamps, recording, titlePremium } from '../src/lib/closing-costs';

const base = { price: 1_000_000, county: 'miami-dade' as const, loan: 0, feePct: 0, feeCovers: false, sellerPaysDeed: false, monthlyFee: 0, months: 3, quotes: 0 };
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.005, `${a} is not ${b}`);

test('state and county rates', () => {
  near(deedTax(1_000_000, 'miami-dade'), 6000); near(deedTax(1_000_000, 'other'), 7000);
  near(deedTax(500_001, 'other'), 3500.7);
  near(mortgageStamps(500_000), 1750); near(intangibleTax(500_000), 1000);
  near(recording(1), 10); near(recording(3), 27);
});

test('title premium follows the state bands', () => {
  near(titlePremium(10_000), 100); near(titlePremium(100_000), 575); near(titlePremium(1_000_000), 5075);
  near(titlePremium(2_000_000), 7575); near(titlePremium(5_000_000), 15075); near(titlePremium(10_000_000), 26325); near(titlePremium(12_000_000), 30325);
});

test('totals: cash, loan, resale and a fee that already covers tax and title', () => {
  near(closingCosts(base).total, 11102);
  near(closingCosts({ ...base, loan: 500_000 }).total, 11102 + 1750 + 1000 + 25 + 171.5);
  near(closingCosts({ ...base, sellerPaysDeed: true }).total, 5102);
  near(closingCosts({ ...base, feePct: 1.75 }).total, 28602);
  near(closingCosts({ ...base, feePct: 1.75, feeCovers: true }).total, 17527);
  near(closingCosts({ ...base, monthlyFee: 1200 }).total, 14702);
  assert.equal(closingCosts({ ...base, price: 0 }).pct, 0);
});

test('county line', () => { assert.equal(countyAt(25.9667), 'miami-dade'); assert.equal(countyAt(25.9777), 'other'); });
