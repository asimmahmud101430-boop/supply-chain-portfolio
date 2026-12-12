# Production Planning & Capacity Analysis

Owner: Asim Mahmud OVI
Status: Planned

Can a production plan meet demand with the available materials and capacity?

## Scope

3 products · 8 weeks
Proposed tools: Excel · Power Query
Learning effort estimate: 24–32 hours

## Data

Create a fictional factory with three finished products, an eight-week demand plan, product bills of materials, opening stock, scheduled receipts and lead times. Add processing times, working days, shifts and a documented usable-capacity assumption. All operating data is synthetic.

Source: Documented synthetic manufacturing data

## Steps

1. **Define the operating scenario:** Create input tables for products, weekly demand, finished-goods stock, component stock, bills of materials, receipts and work-center capacity. Keep units and weekly boundaries consistent.

2. **Build the production schedule:** Calculate weekly projected finished-goods balances and net production requirements. State the lot-sizing rule and preserve the distinction between planned production and actual output.

3. **Calculate material requirements:** Explode the product bills of materials, net against stock and scheduled receipts, and offset planned component orders by lead time. Flag required releases that fall before the planning horizon.

4. **Compare load with capacity:** Multiply planned quantities by processing minutes per unit. Compare the weekly required minutes with usable work-center minutes. Label overloaded weeks; the initial plan is not capacity-feasible until those gaps are resolved.

5. **Test a feasible response:** Evaluate a documented higher-demand scenario and options such as changing production timing or available hours. Recalculate inventory, component requirements and capacity before recommending an option.

## Intended measures

- Projected finished-goods balance
- Component shortages by week
- Capacity utilization by work center
- Unresolved capacity gap (minutes)

## Planned deliverables

- Excel production schedule and material requirements model
- Weekly load-versus-capacity dashboard
- Scenario comparison and a documented planning recommendation

## Validation

Reconcile opening stock plus receipts minus consumption to ending stock. Trace one component manually through its bill of materials and lead-time offset. Increasing demand should flow through production, material needs and capacity load.

## Limitations

This is a learning simulation, not a real factory implementation. Processing times, lead times and usable capacity are assumptions. Explicitly document whether setup time, scrap, yield loss and downtime are included.

No analysis results or measured improvements are claimed at this stage.
