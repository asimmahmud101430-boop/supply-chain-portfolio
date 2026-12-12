# Demand Forecasting & Accuracy Review

Owner: Asim Mahmud OVI
Status: Planned

Which simple forecast provides a useful baseline for weekly planning?

## Scope

5 selected products
Proposed tools: Excel · Power BI
Learning effort estimate: 22–30 hours

## Data

Select five products from the retail dataset and construct a contiguous calendar of complete weeks. Include zero-sales weeks. Set aside the last four complete weeks as a holdout and use an earlier validation period to choose model settings.

Source: UCI Online Retail — https://archive.ics.uci.edu/dataset/352/online+retail

## Steps

1. **Define the weekly calendar:** Choose and document the start of each week. Exclude partial boundary weeks, clean the transaction data and aggregate units by product and week.

2. **Inspect demand patterns:** Review missing weeks, unusual sales and product-level variability. Record any treatment of outliers and retain the original observations.

3. **Build forecasting baselines:** Compare a naive forecast and a moving average. Use earlier validation data to select the moving-average window. Fix a four-week forecast origin and document how each baseline produces multi-step predictions.

4. **Evaluate unseen weeks:** Compare both methods over the same four held-out weeks. Calculate MAE, signed bias and WAPE when total actual units are positive. Keep holdout observations out of model selection.

5. **Present a planning recommendation:** Build a forecast-versus-actual report, explain where the chosen method struggles, and connect forecast uncertainty with inventory and production decisions.

## Intended measures

- Mean absolute error (units)
- Forecast bias (forecast minus actual)
- WAPE with a valid denominator
- Forecast versus actual units

## Planned deliverables

- Excel forecasts and model evaluation table
- Power BI accuracy report after validating the Excel model
- Case study documenting the forecast origin and evaluation method

## Validation

Check calendar completeness and aggregation totals. Compare a manually calculated forecast with the workbook. Confirm that both methods use the same forecast horizon and no future observations leak into model settings.

## Limitations

Recorded sales may understate demand during historical stockouts. The data window is short for annual seasonality. The holdout is small, so one result does not establish that a model will perform best in future periods.

No analysis results or measured improvements are claimed at this stage.
