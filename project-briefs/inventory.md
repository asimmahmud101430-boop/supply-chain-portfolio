# Inventory & Replenishment Planning

Owner: Asim Mahmud OVI
Status: Planned

Which products need attention, and when should stock be replenished?

## Scope

30 selected products
Proposed tools: Excel · Power Query
Learning effort estimate: 32–42 hours

## Data

Use UK sales from January–October 2011 and select 30 products by historical sales revenue. Create a separately labelled simulated inventory snapshot for 1 November 2011, including on-hand stock, open orders, backorders and fixed supplier lead times.

Source: UCI Online Retail — https://archive.ics.uci.edu/dataset/352/online+retail

## Steps

1. **Prepare the sales data:** Preserve the original file. Clean dates and product codes in Power Query, filter the analysis period, and document how cancellations, returns and non-product entries are treated.

2. **Build daily product histories:** Include all 304 calendar days, including days with zero recorded sales. Reconcile the daily matrix with the cleaned transaction totals.

3. **Set product priorities:** Rank the 30 selected products by sales revenue and apply a documented revenue-based ABC rule. Explain that revenue priority does not establish profit contribution.

4. **Model replenishment:** Use average daily sales, daily variability, simulated lead times and a documented safety factor. Calculate inventory position, safety stock, reorder points and illustrative order quantities.

5. **Verify and communicate:** Check a manual example and test stock and lead-time changes. Create an Excel dashboard, an action table and a one-page case study with evidence-based recommendations.

## Intended measures

- Historical sales revenue
- SKUs requiring reorder
- A-class SKUs requiring reorder
- On-hand days of cover

## Planned deliverables

- Excel workbook with visible formulas and assumptions
- Replenishment dashboard and SKU action table
- One-page case study and reproducible README

## Validation

Source totals must reconcile to product and daily totals. Review the zero-sales calendar, missing inputs, formula errors, and the direction of changes when stock or lead time changes.

## Limitations

Sales are a proxy for demand; lost sales are not observed. Inventory balances and lead times are simulated. The basic model assumes fixed lead time and does not account for supplier MOQs, pack sizes or demand seasonality.

No analysis results or measured improvements are claimed at this stage.
