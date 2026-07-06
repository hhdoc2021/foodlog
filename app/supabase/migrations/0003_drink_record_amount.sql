-- Standardize drink quantity for stats: replace the free-text `quantity`
-- (e.g. "1잔", "500ml") with a numeric `amount` paired with a unit fixed per
-- category (ml for coffee/tea/soda/juice, glass count for alcohol). The unit
-- itself is derived from `category` in the app layer, not stored per row.
-- The old `quantity` column is kept as-is (unused by new code) so no
-- historical data is lost; existing records are re-entered manually.

alter table drink_records add column if not exists amount numeric;
