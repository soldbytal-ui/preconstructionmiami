import test from 'node:test';
import assert from 'node:assert/strict';
import { CITY_TAX, loanPayment, taxCity, yearlyTax, areaTax } from '../src/lib/property-tax';
const near = (a: number, b: number, d = 0.01) => assert.ok(Math.abs(a - b) < d, `${a} is not ${b}`);

test('tax with and without a homestead', () => {
  near(yearlyTax(1_000_000, 'miami'), 19954.4);
  near(yearlyTax(1_000_000, 'miami', 'home'), 975 * 6.623 + 850 * (19.9544 - 6.623));
  near(yearlyTax(1_000_000, 'miami', 'new-resident'), 975 * 6.623 + 950 * (19.9544 - 6.623));
  assert.equal(yearlyTax(20_000, 'miami', 'home'), 0);
});

test('Palm Beach totals add up from their parts', () => {
  const shared = 4.5 + 0.021 + 3.039 + 3.248 + 0.4908 + 0.6561 + 0.0948 + 0.1026 + 0.0327 + 0.027;
  near(CITY_TAX['boca-raton'].mills, shared + 3.6639, 1e-6); near(CITY_TAX['west-palm-beach'].mills, shared + 8.1336, 1e-6); near(CITY_TAX['delray-beach'].mills, shared + 6.379, 1e-6);
});

test('the city comes from the address first, then the area', () => {
  assert.equal(taxCity('94 NE 29th St, Miami FL 33137', 'midtown-wynwood'), 'miami');
  assert.equal(taxCity('1 Coral Way, Miami FL 33145', 'coral-gables'), 'miami');
  assert.equal(taxCity('1174 Hillsboro Mile, Hillsboro Beach, FL 33062', 'pompano-beach'), 'hillsboro-beach');
  assert.equal(taxCity('1 Ocean Blvd, Delray Beach, FL 33483', 'boca-raton'), 'delray-beach');
  assert.equal(taxCity(null, 'surfside'), 'surfside'); assert.equal(taxCity('Somewhere', 'brickell'), null);
});

test('loan payment', () => { near(loanPayment(500_000, 6, 30), 2997.75); near(loanPayment(360_000, 0, 30), 1000); assert.equal(loanPayment(0, 6, 30), 0); });

test('an area takes its own city rate, and an unknown area has none', () => {
  assert.equal(areaTax('brickell')?.key, 'miami');
  assert.equal(areaTax('south-beach')?.name, 'Miami Beach');
  assert.equal(areaTax('key-biscayne')?.rank, 1);
  const top = areaTax('north-bay-village'); assert.equal(top?.rank, top?.of);
  assert.equal(areaTax('palm-beach'), null);
});
