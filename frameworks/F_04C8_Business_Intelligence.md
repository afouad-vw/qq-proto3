# F_04C8_Business_Intelligence

> **Round 2 · 16 December 2026.** Updated by the founding team from the prototype review (Framework and Agent Updates v1.3; Prototype Gap List v2.8); for Fouad's review. Governing product set: Product Story v3.9, Stage Anatomy v3.10, Roster and Orchestration v1.9, Entity and Data Model Brief v5.9, The Product Scope: Round One v5.5, My Product Decisions for the Extended Scope (16 December 2026).
> **Changed in this version:** adds a step map: each method step marked code, single call, agent or person (FC13; X22). performance.* paths moved to assessment.performance.* (FC18). adds the 2026 investor lens (sheet 1b); gross burn formula corrected (total monthly cash operating outflow); net burn and the burn multiple added; runway in base and downside cases, USD beside local currency; MAGNiTT removed as a revenue benchmark (it reports funding and valuations) (FC10).
> **One model (FC1).** The Method, Decision Rules and Output Contract govern this framework. Where a domain sheet differs from them, they apply, and the sheet is rewritten to them in one namespace when the workbook is next regenerated.



## Overview

F_04C8 — BUSINESS INTELLIGENCE
Build › Setup · Venture Development · venture file Section 06
PURPOSE
Define what the venture measures: which functions, which KPIs each carries, where every number comes from, who owns it, who may see it, what good looks like, and how it is shown. This framework produces the structure from a library of 194 candidate KPIs across twelve functions. Business Setup & Integrations (F_05C) then connects the tools it names, and the Performance read (F_07) populates the structure from those connections.
THE GOVERNING RULE
THE RIGHT KPIs, NOT INVENTED ONES. Every KPI is drawn from published catalogues and current market standards for this venture’s model and sector, and carries a cited benchmark or none at all. A KPI a founder cannot compare against anything is a number, not intelligence.
SHEET GUIDE
Sheet | Covers
1 BI Principles | The key aspects of smart, effective business intelligence
2 KPIs by Function | The field schema every KPI must satisfy, and how many each function may carry
3 KPI Library A | Executive, Sales, Marketing
4 KPI Library B | Operations & Delivery, Financial, Customer & Support
5 KPI Library C | Product & Technology, People & Organisation, Fundraising
6 KPI Library D | Market Position, Impact & ESG, Governance & Risk
7 Data Views | How each number is shown — stat, growth graph, chart, matrix — and why
8 Model Variants | How the KPI set changes with the business model
9 KPI Research | Reference catalogues, benchmark tiers, and how the agent sources both
10 Business Dashboard | What appears on the overall dashboard, and what never does
11 Tools & Consolidation | How data is collected, consolidated and presented
Conclusion | Summary
December 2026 update: moves from the tactical group to Build › Setup, beside Business Setup & Integrations (F_05C). Setup covers three kinds of tool: marketing channels and tools, accounting tools and BI tools. This framework decides what is measured and which tool plays which role in the chain; F_05C makes and maintains the connections (integrations.connections[]); the Performance read (Assessment › Venture Performance) reads them. Sheet 11 is the handoff.

## 1 BI Principles

1 · BUSINESS INTELLIGENCE PRINCIPLES
The key aspects. Every KPI in sheet 2 is tested against these.
THE PRINCIPLES
Principle | Means | Test
Every metric drives a decision | A number that changes nothing should not be collected | What would you do differently if this moved? If nothing, remove it.
Fewer metrics, watched properly | A dashboard of forty numbers is watched as carefully as a dashboard of none | Could someone recite the top five from memory?
Leading before lagging | Lagging metrics report an outcome already decided | Does this tell me in time to act, or only after?
One owner per metric | A metric everyone can see and nobody owns moves without anyone noticing | Whose number is this?
Measurable with what exists | A KPI requiring a system nobody has built is a plan for a KPI | Where does this number come from today?
Frequency matches decision speed | Daily data on a quarterly decision is noise | How often could you actually act on this?
Access matches accountability | People see what they are responsible for, plus the shared picture | Who needs this to do their job?
Some things need a human | Not everything worth knowing arrives as a number | Is this observable in data, or does someone have to ask?
A metric with no threshold is a chart | Define what good, acceptable and bad look like before collecting | At what value does someone act?

## 1b The 2026 Investor Lens

1b · THE 2026 INVESTOR LENS
Every metric is read the way investors read it in 2026, and always together with the founders and the market (the Know Your Venture dimensions), never on its own.
Measure | What it is | Read at
Burn multiple | Net burn ÷ net new ARR in the same period (lower is better) | Seed onward; the Series A test
Net revenue retention | Revenue this period from last period's customers ÷ their revenue last period, with logo churn and dollar churn beside it | Once there are repeat customers
LTV to CAC, gross margin and payback | Lifetime gross profit ÷ cost to acquire; months of gross profit to recover CAC | Once acquisition is paid for
Clean traction | Bookings, billings and recognised revenue kept apart, never added together | Always
Revenue per employee | Recognised revenue ÷ full-time staff; read for AI-native ventures | Seed onward
Runway with a downside case | Cash ÷ net monthly burn, in months, base and downside | Always; a vital sign on the twin
Dilution across rounds | Founder ownership after each modelled round | Every raise
BEFORE REVENUE, OTHER EVIDENCE STANDS IN
Willingness to pay (a signed pilot, a deposit, a letter of intent), pilot retention, and cost per learning milestone. Each is labelled as a stand-in.
THE BAR BY STAGE
Stage | What investors look for
Pre-seed | Founder-market fit, speed of execution, a sharp problem definition, early customer pull
Seed | Early revenue or usage, retention signals, burn against learning milestones
Series A | A repeatable go-to-market motion, net revenue retention, the burn multiple
Series B and growth | Scaling efficiency and unit economics at volume
RULES
Rule | Reason
Benchmarks are set per business model (not only B2B software) and per market (Egypt, the Gulf, the wider region), each with its source and date | A SaaS benchmark applied to a marketplace or a hardware venture misreads it
Every figure in USD, with local currency beside it and the conversion date | Investors compare in USD; founders spend in local currency (D9)
Every metric carries its source and its confidence | A figure without provenance cannot be relied on
A stand-in is never presented as the metric it stands in for | Willingness to pay is not revenue

## 2 KPIs by Function

2 · KPIs BY FUNCTION
Every KPI, per function, with everything needed to actually run it.
REQUIRED PER KPI
Field | Required | Notes
kpi_id | yes | kpi_01 …
function | yes | Marketing · sales · account management · service delivery · product · supply · finance · admin · people · BI
kpi | yes | Named precisely. "Conversion" is not a KPI; "pilot-to-annual conversion rate" is.
definition | yes | The exact calculation, so two people compute the same number
type | yes | leading / lagging
data_source | yes | THE KEY FIELD. Where the number actually comes from — a system, a document, or a person.
collection_method | yes | automated / manual / AI-assisted / requires a human to ask
decision_or_action | yes | THE KEY FIELD. What is done differently when it moves. A KPI with no action is removed.
threshold | yes | What good, acceptable and bad look like
frequency | yes | How often it is reviewed, matched to how often it can be acted on
access | yes | Who sees it — owner, function, leadership, or everyone
owner | yes | One position
exists_today | yes | yes / no. If no, what must be built.
FUNCTION COVERAGE
Function | Typical KPI focus | Limit
Marketing | Reach, engagement, qualified leads generated | 2–3
Sales | Pipeline, conversion by stage, cycle length, close rate | 3–4
Account management | Retention, expansion, satisfaction, support load | 3–4
Service delivery | SLA adherence, quality, throughput, error rate | 3–4
Product | Adoption, usage depth, reliability, time to first value | 2–3
Supply | Lead time, landed cost, stock cover, failure rate | 2–3
Finance | Revenue, contribution, burn, runway, collections | 4–5
People | Capacity, load coverage, retention | 1–2
Business intelligence | Data completeness and freshness | 1
Between 20 and 30 KPIs across the whole business is workable. Beyond that, the ones that matter are diluted by the ones that do not.
METRICS THAT REQUIRE A HUMAN
Some of the most predictive signals are not in any system — whether a customer acted on a finding, whether a supervisor is still scanning when nobody is watching, why a customer chose not to renew. These are recorded as KPIs with a human collection method and a named owner, not omitted because they are inconvenient to instrument.

## 3 KPI Library A

3 · KPI LIBRARY — Executive · Sales · Marketing
Candidate KPIs. The agent selects from these against the model and the sheet-2 limits.
Every KPI carries all eight required attributes plus the data view it is rendered in. A KPI without an owner, a source and a frequency is a number somebody produces once and never again. Benchmarks are cited or left blank — never invented.
EXECUTIVE  ·  25 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Revenue | Total recognised revenue in the period | Lagging · profitability | Billing / accounting | Is the business growing at all | Monthly | Founder | Founder, board, investors | Sector median for the business model, with its source (MAGNiTT reports funding and valuations, not revenue, and is not cited here) | Stat + growth graph
Sales growth rate | (Current net sales − prior) / prior × 100 | Lagging · growth | Accounting | Whether growth is accelerating or decaying | Monthly | Founder | Founder, board, investors | T2D3 for SaaS | Growth graph
Transactions, count | Completed sales in the period | Lagging · volume | Billing / POS | The volume behind the revenue line | Weekly | Founder | Founder, board | — | Stat + growth graph
Transactions, value | Gross value of completed sales | Lagging · volume | Billing / POS | Revenue before recognition timing | Weekly | Founder | Founder, board | — | Stat + growth graph
Gross profit margin | (Net sales − COGS) / net sales × 100 | Lagging · profitability | Accounting | Whether the core model works | Monthly | Founder | Founder, board, investors | SaaS 70–85%, Klipfolio | Stat + trend line
Net profit margin | Net income / revenue × 100 | Lagging · profitability | Accounting | The bottom line, after everything | Monthly | Founder | Founder, board, investors | NetSuite | Stat + waterfall
Operating cash flow | Cash generated by core operations | Lagging · liquidity | Accounting | Whether operations fund themselves | Monthly | Founder | Founder, board | Positive is the bar | Waterfall
Cash on hand | Closing cash balance | Lagging · liquidity | Bank feed | How much room is left | Weekly | Founder | Founder, board | — | Stat + growth graph
Gross burn rate | Total cash operating outflow in the month | Leading · liquidity | Bank + accounting | How fast the cash goes | Monthly | Founder | Founder, board, investors | NetSuite | Stat + growth graph
Net burn rate | Cash outflow − cash inflow in the month | Leading · liquidity | Bank + accounting | What the month really costs | Monthly | Founder | Founder, board, investors | — | Stat + growth graph
Burn multiple | Net burn ÷ net new ARR in the same period | Leading · efficiency | Derived | How much is burned for each new dollar of recurring revenue | Quarterly | Founder | Founder, board, investors | By stage and business model, with source | Stat + trend
Runway | Cash on hand / net monthly burn, base and downside case, in USD with local currency beside it | Leading · liquidity | Derived | When the next raise must close | Monthly | Founder | Founder, board, investors | 18–24m post-raise | Gauge
Working capital | Current assets − current liabilities | Lagging · liquidity | Accounting | Short-term financial room | Monthly | Founder | Founder, board | NetSuite | Gauge + ledger
Current ratio | Current assets / current liabilities | Lagging · liquidity | Accounting | Can short-term obligations be met | Monthly | Founder | Founder, board, investors | > 1.0, NetSuite | Gauge
Active customers | Customers with a live relationship | Lagging · volume | CRM / billing | The denominator under everything | Monthly | Founder | All | — | Stat + growth graph
Customer retention rate | Customers still buying at period end | Lagging · retention | CRM / billing | Whether the base holds | Monthly | Founder | Founder, board, investors | Klipfolio | Stat + trend line
Net revenue retention | Revenue from last period’s customers, this period | Lagging · retention | Billing | Whether the model compounds | Quarterly | Founder | Founder, board, investors | > 100%, SaaS Capital | Stat + trend line
Customer acquisition cost | Fully loaded cost to acquire one customer | Lagging · efficiency | Marketing + payroll + CRM | Whether growth is affordable | Quarterly | Founder | Founder, board, investors | Klipfolio | Stat + trend line
Customer lifetime value | Expected total value of a customer | Leading · efficiency | Billing + CRM | What a customer is worth | Quarterly | Founder | Founder, board, investors | Klipfolio | Stat
LTV : CAC | Lifetime value over acquisition cost | Leading · efficiency | Derived | Whether unit economics work | Quarterly | Founder | Founder, board, investors | ≥ 3:1, Klipfolio | Gauge
CAC payback | Months for gross profit to repay CAC | Leading · efficiency | Derived | The single best efficiency test | Quarterly | Founder | Founder, board, investors | < 12m, OpenView | Gauge
Rule of 40 | Growth rate + profit margin | Lagging · efficiency | Derived | Whether growth is bought too dearly | Quarterly | Founder | Founder, board, investors | ≥ 40, Bessemer | Gauge
Return on assets | Net income / total assets | Lagging · efficiency | Accounting | How well assets generate profit | Quarterly | Founder | Founder, board | NetSuite | Stat
Revenue per employee | Revenue / headcount | Lagging · efficiency | Accounting + HR | Whether scale is real or headcount | Quarterly | Founder | Founder, board, investors | — | Stat + trend line
Sales pipeline value | Weighted value of open opportunities | Leading · growth | CRM | Whether next quarter exists | Weekly | Founder | Founder, board | 3–4× target | Funnel
North star metric | The one measure best representing value delivered | Leading · strategic | Varies by model | What everything else should serve | Weekly | Founder | All | — | Stat + growth graph
Composite venture score | The F_02 assessment composite with confidence | Lagging · strategic | F_02 / F_06E | Independent read on readiness | Per cycle | Assessment agent | Founder, board | — | Gauge
SALES  ·  24 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Sales revenue | Total income from goods or services sold | Lagging · volume | Billing | The starting point of any sales analysis | Weekly | Sales lead | Sales, founder | Klipfolio | Stat + growth graph
Transactions, count | Number of completed sales | Lagging · volume | Billing / POS | Volume, independent of price | Weekly | Sales lead | Sales, founder | — | Stat + growth graph
Transactions, value | Total value of completed sales | Lagging · volume | Billing / POS | Value, independent of volume | Weekly | Sales lead | Sales, founder | — | Stat + growth graph
Average deal size | Average value of each sales transaction | Lagging · volume | CRM + billing | Whether the motion matches the price | Monthly | Sales lead | Sales, founder | Klipfolio | Stat + trend line
Average purchase value | Average value per customer transaction | Lagging · volume | Billing | Basket depth | Monthly | Sales lead | Sales, founder | Klipfolio | Stat + trend line
Units sold | Volume where the model is unit-based | Lagging · volume | Billing / POS | Physical throughput | Weekly | Sales lead | Sales, ops | — | Stat + growth graph
Bookings | Contracted value signed in the period | Leading · growth | CRM | Revenue committed but not yet recognised | Monthly | Sales lead | Sales, founder | — | Stat + growth graph
Sales pipeline value | Total value of open opportunities | Leading · growth | CRM | Estimate of future revenue | Weekly | Sales lead | Sales, founder | Klipfolio | Funnel
Pipeline coverage | Pipeline / target | Leading · growth | Derived | Whether the target is reachable | Weekly | Sales lead | Sales, founder | ≥ 3× | Gauge
Sales qualified leads | Leads vetted and ready for sales | Leading · conversion | CRM | Prioritises effort on real prospects | Weekly | Sales lead | Sales, marketing | Klipfolio | Stat + growth graph
Lead conversion rate | Leads that become paying customers | Lagging · conversion | CRM | Where the funnel actually leaks | Monthly | Sales lead | Sales, marketing | Klipfolio | Funnel
Win rate | Closed-won / closed total | Lagging · conversion | CRM | Whether the offer converts | Monthly | Sales lead | Sales, founder | B2B 15–25% | Stat + trend line
Average sales cycle length | Days from first contact to close | Lagging · efficiency | CRM | Cash timing and planning horizon | Monthly | Sales lead | Sales, founder | Klipfolio | Distribution
Quota attainment rate | Reps meeting or exceeding quota | Lagging · efficiency | CRM | Whether the target was real | Monthly | Sales lead | Sales, founder | ≥ 70% of reps | Bar by rep
Sales productivity | Revenue generated per rep per period | Lagging · efficiency | CRM + HR | Effectiveness of the sales team | Monthly | Sales lead | Sales, founder | Klipfolio | Bar by rep
Upsell / cross-sell rate | Existing customers buying more | Leading · growth | Billing | Whether the base expands | Quarterly | Sales lead | Sales, founder | Klipfolio | Stat + trend line
Average revenue per user | Revenue / active customers | Lagging · volume | Billing | Value each customer brings | Monthly | Sales lead | Sales, founder | Klipfolio | Stat + trend line
Customer churn rate | Customers who stop buying in the period | Lagging · retention | CRM | The clearest failure signal | Monthly | Sales lead | Founder, board | B2B < 1%/mo | Stat + trend line
Cost per acquisition | Cost to acquire via a specific channel | Lagging · efficiency | Ad platforms + CRM | Most cost-effective acquisition route | Monthly | Sales lead | Sales, marketing | Klipfolio | Bar by channel
Sales by channel | Revenue split by route to market | Lagging · composition | CRM / billing | Where revenue actually comes from | Monthly | Sales lead | Sales, founder | — | Stacked bar
Sales by product line | Revenue split by SKU or plan | Lagging · composition | Billing | Which product carries the business | Monthly | Sales lead | Sales, founder | — | Stacked bar
Sales by geography | Revenue split by territory | Lagging · composition | Billing | Where the market actually is | Quarterly | Sales lead | Sales, founder | — | Bar by region
Lost-reason distribution | Closed-lost grouped by cause | Lagging · diagnostic | CRM | What the market is refusing, and why | Monthly | Sales lead | Sales, founder | — | Distribution
Discount depth | Average discount off list price | Lagging · pricing | CRM / billing | Whether price is holding | Monthly | Sales lead | Sales, founder | — | Distribution
MARKETING  ·  26 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Website sessions | Visits in the period | Leading · traffic | Web analytics | Whether the top of funnel is fed | Weekly | Marketing lead | Marketing, founder | — | Stat + growth graph
Unique visitors | Distinct people reaching the site | Leading · traffic | Web analytics | Reach, net of repeat visits | Weekly | Marketing lead | Marketing | — | Stat + growth graph
Website traffic by source | Sessions split organic, paid, direct, referral, social | Leading · composition | Web analytics | Which channels actually drive traffic | Weekly | Marketing lead | Marketing, founder | Klipfolio | Stacked bar
Bounce rate | Sessions leaving without interaction | Lagging · engagement | Web analytics | Whether the page matches the promise | Weekly | Marketing lead | Marketing | B2B 40–60% | Stat + trend line
Average time on site | Average session duration | Leading · engagement | Web analytics | Whether content holds attention | Monthly | Marketing lead | Marketing | Klipfolio | Stat + trend line
Pages per session | Depth of visit | Leading · engagement | Web analytics | Whether visitors explore | Monthly | Marketing lead | Marketing | — | Stat
Conversion rate | Visitors taking the desired action | Lagging · conversion | Web analytics | Effectiveness of the whole funnel | Weekly | Marketing lead | Marketing, sales | B2B 1–3% | Stat + trend line
Landing page conversion rate | Conversions on a specific landing page | Lagging · conversion | Web analytics | Whether the page and offer work | Weekly | Marketing lead | Marketing | Klipfolio | Bar by page
Marketing qualified leads | Leads meeting the agreed definition | Leading · conversion | CRM + analytics | Focus effort on high-potential leads | Weekly | Marketing lead | Marketing, sales | Klipfolio | Stat + growth graph
Cost per lead | Spend / leads generated | Lagging · efficiency | Ad platforms + CRM | Efficiency of lead generation | Monthly | Marketing lead | Marketing, founder | Klipfolio | Stat + trend line
Cost per acquisition | Cost to acquire a customer per channel | Lagging · efficiency | Ad platforms + CRM | Most cost-effective channel | Monthly | Marketing lead | Marketing, founder | Klipfolio | Bar by channel
Return on marketing investment | Revenue generated / campaign cost | Lagging · efficiency | Ad platforms + billing | Which activities are actually profitable | Monthly | Marketing lead | Marketing, founder | Klipfolio | Bar by campaign
Return on ad spend | Revenue returned per unit of ad spend | Lagging · efficiency | Ad platforms | Whether paid acquisition pays | Weekly | Marketing lead | Marketing, founder | Klipfolio | Stat + trend line
Click-through rate | Clicks / impressions | Leading · engagement | Ad platforms | Whether creative captures attention | Weekly | Marketing lead | Marketing | Klipfolio | Stat + trend line
Social media follower growth | Rate of audience growth per platform | Leading · audience | Social platforms | Whether the audience compounds | Monthly | Marketing lead | Marketing | Klipfolio | Growth graph
Social media engagement rate | Interactions / impressions per platform | Leading · engagement | Social platforms | Whether content connects | Weekly | Marketing lead | Marketing | LinkedIn 2–5% | Bar by platform
Social media reach | Total people who saw the posts | Leading · audience | Social platforms | Potential for engagement and conversion | Weekly | Marketing lead | Marketing | Klipfolio | Growth graph
Social-sourced sessions | Traffic attributed to social | Leading · traffic | Analytics + UTM | Whether social produces anything | Weekly | Marketing lead | Marketing, founder | — | Stacked bar
Email list size | Subscribers, net of unsubscribes | Leading · audience | Email platform | Owned audience, not rented | Monthly | Marketing lead | Marketing | — | Growth graph
Email open rate | Opens / delivered | Leading · engagement | Email platform | Whether the subject line works | Per send | Marketing lead | Marketing | 20–30%, Klipfolio | Stat + trend line
Email click-through rate | Clicks / delivered | Leading · engagement | Email platform | Whether the content is compelling | Per send | Marketing lead | Marketing | Klipfolio | Stat + trend line
Email conversion rate | Recipients completing the desired action | Lagging · conversion | Email + CRM | Whether email produces revenue | Per send | Marketing lead | Marketing, sales | Klipfolio | Funnel
Branded search volume | Queries containing the brand name | Leading · awareness | Search console | Whether the market knows the name | Monthly | Marketing lead | Marketing, founder | — | Growth graph
Keyword rankings | Positions held on target terms | Leading · awareness | SEO tool | Whether organic reach is building | Monthly | Marketing lead | Marketing | Klipfolio | Table
Organic share of pipeline | Pipeline not paid for | Leading · efficiency | Analytics + CRM | Distribution capability, measured | Quarterly | Marketing lead | Founder | — | Donut + trend line
Share of voice | Mentions against the named comparison set | Lagging · awareness | Media monitoring | Whether the market hears us | Quarterly | Marketing lead | Founder | — | Stat + trend line

## 4 KPI Library B

4 · KPI LIBRARY — Operations & Delivery · Financial · Customer & Support
Candidate KPIs. The agent selects from these against the model and the sheet-2 limits.
Every KPI carries all eight required attributes plus the data view it is rendered in. A KPI without an owner, a source and a frequency is a number somebody produces once and never again. Benchmarks are cited or left blank — never invented.
OPERATIONS & DELIVERY  ·  20 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
On-time delivery | Deliveries inside the promised window | Lagging · quality | Ops system | Whether the promise holds | Weekly | Ops lead | Ops, founder | ≥ 95%, Klipfolio | Gauge
Order cycle time | Time from order to delivery | Lagging · efficiency | Ops system | Throughput and customer wait | Weekly | Ops lead | Ops | Klipfolio | Distribution
Throughput rate | Units produced or delivered per period | Lagging · volume | Ops system | Whether capacity converts to output | Weekly | Ops lead | Ops, founder | Klipfolio | Growth graph
Capacity utilisation | Used / available capacity | Leading · efficiency | Ops system | Whether the next customer can be served | Monthly | Ops lead | Ops, founder | 70–85%, Klipfolio | Gauge
First pass yield | Delivered correctly first time, no rework | Lagging · quality | Ops system | Process efficiency, honestly measured | Monthly | Ops lead | Ops, founder | Klipfolio | Gauge
Order picking accuracy | Orders picked without error | Lagging · quality | Ops system | Error cost before it reaches the customer | Weekly | Ops lead | Ops | Klipfolio | Gauge
Incident rate | Incidents per hundred deliveries | Lagging · quality | Ops system | Where quality is failing | Weekly | Ops lead | Ops, founder | — | Trend line
Mean time to resolve | Hours from raise to close | Lagging · quality | Ticketing | Whether failures are contained | Weekly | Ops lead | Ops | — | Distribution
SLA adherence | Commitments met / commitments made | Lagging · quality | Ops system | Contractual exposure | Monthly | Ops lead | Ops, founder | — | Gauge
Production downtime | Time production is halted | Lagging · efficiency | Ops system | Lost capacity, costed | Weekly | Ops lead | Ops, founder | Klipfolio | Trend line
Labour productivity | Output per hour of labour | Lagging · efficiency | Ops + HR | Whether work is efficient | Monthly | Ops lead | Ops, founder | Klipfolio | Bar
Cost per unit delivered | Fully loaded delivery cost per unit | Lagging · cost | Accounting + ops | Whether margin survives scale | Monthly | Founder | Founder, ops | — | Stat + trend line
Cost of goods sold | Direct cost of producing what was sold | Lagging · cost | Accounting | The input to gross margin | Monthly | Founder | Founder, board | NetSuite | Stacked bar
Cost variance | Planned cost vs actual | Lagging · cost | Accounting + plan | Whether the budget is believable | Monthly | Founder | Founder, board | NetSuite | Bubble
Inventory turnover | COGS / average inventory | Lagging · efficiency | Inventory system | Whether stock moves | Monthly | Ops lead | Ops, founder | NetSuite | Stat + trend line
Days inventory outstanding | 365 / inventory turnover | Lagging · efficiency | Derived | How long stock sits | Monthly | Ops lead | Ops, founder | NetSuite | Stat
Supplier on-time rate | Inbound deliveries arriving on time | Leading · risk | Ops system | Upstream risk before it becomes ours | Monthly | Ops lead | Ops | — | Bar by supplier
Waste reduction rate | Decrease in waste materials | Lagging · sustainability | Ops system | Cost and sustainability together | Quarterly | Ops lead | Ops, founder | Klipfolio | Trend line
Automation share | Tasks completed without a human | Leading · efficiency | Ops system | The operating model, measured | Quarterly | Ops lead | Founder | — | Stat + trend line
Uptime | Service availability, where digital | Lagging · quality | Monitoring | Whether the service is there | Weekly | Product lead | Product, ops | 99.9% | Gauge
FINANCIAL  ·  23 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Gross profit margin | (Net sales − COGS) / net sales × 100 | Lagging · profitability | Accounting | Core business profitability | Monthly | Founder | Founder, board, investors | SaaS 70–85% | Stat + trend line
Return on sales | EBIT / net sales × 100 | Lagging · profitability | Accounting | Operating profit per unit of revenue | Monthly | Founder | Founder, board | NetSuite | Stat + trend line
Net profit margin | Net income / revenue × 100 | Lagging · profitability | Accounting | Profit after everything | Monthly | Founder | Founder, board, investors | NetSuite | Stat + waterfall
Operating cash flow ratio | Operating cash flow / current liabilities | Lagging · liquidity | Accounting | Can short-term debt be paid from operations | Monthly | Founder | Founder, board | > 1.0, NetSuite | Gauge
Current ratio | Current assets / current liabilities | Lagging · liquidity | Accounting | Short-term liquidity | Monthly | Founder | Founder, board, investors | > 1.0, NetSuite | Gauge
Quick ratio | (Current assets − inventory) / current liabilities | Lagging · liquidity | Accounting | Liquidity without selling stock | Monthly | Founder | Founder, board, investors | > 1.0, NetSuite | Gauge
Working capital | Current assets − current liabilities | Lagging · liquidity | Accounting | Financial room, in currency | Monthly | Founder | Founder, board | NetSuite | Gauge + ledger
Gross burn rate | Total cash operating outflow in the month | Leading · liquidity | Bank + accounting | How fast cash is consumed | Monthly | Founder | Founder, board, investors | NetSuite | Stat + growth graph
Accounts receivable turnover | Sales on account / average AR | Lagging · efficiency | Accounting | How effectively money is collected | Monthly | Founder | Founder | NetSuite | Stat + trend line
Days sales outstanding | 365 / AR turnover | Lagging · efficiency | Derived | How quickly customers pay | Monthly | Founder | Founder, board | NetSuite | Distribution
Accounts payable turnover | Net credit purchases / average AP | Lagging · efficiency | Accounting | How fast suppliers are paid | Monthly | Founder | Founder | NetSuite | Stat
Days payable outstanding | (AP × 365) / COGS | Lagging · efficiency | Derived | Supplier terms, in days | Monthly | Founder | Founder | NetSuite | Stat
Cash conversion cycle | Days inventory outstanding + days sales outstanding | Lagging · efficiency | Derived | Time from cash out to cash back | Monthly | Founder | Founder, board | NetSuite | Stat + trend line
Budget variance | (Actual − budgeted) / budgeted × 100 | Lagging · control | Accounting + F_04D | Whether the plan is believable | Monthly | Founder | Founder, board | ± 10%, NetSuite | Bubble
Fixed asset turnover | Total sales / average fixed assets | Lagging · efficiency | Accounting | Sales generated per unit of asset | Quarterly | Founder | Founder, board | NetSuite | Stat
Return on assets | Net income / total assets | Lagging · efficiency | Accounting | How well assets generate profit | Quarterly | Founder | Founder, board | NetSuite | Stat
SG&A ratio | (Selling + general + admin) / net sales | Lagging · cost | Accounting | Overhead as a share of revenue | Monthly | Founder | Founder, board | NetSuite | Stat + trend line
Interest coverage | EBIT / interest expense | Lagging · leverage | Accounting | Whether debt can be serviced | Quarterly | Founder | Founder, board, investors | NetSuite | Stat
Debt-to-equity ratio | Total liabilities / shareholders’ equity | Lagging · leverage | Accounting | How leveraged the venture is | Quarterly | Founder | Founder, board, investors | NetSuite | Stat
Revenue concentration | Share of revenue from the largest customer | Leading · risk | Billing | Single-customer risk | Quarterly | Founder | Founder, board, investors | < 25% | Donut
Deferred revenue | Billed but not yet recognised | Lagging · liquidity | Billing | Committed future revenue | Monthly | Founder | Founder, board | — | Growth graph
FX exposure | Share of cost in foreign currency | Leading · risk | Accounting | Import risk, sized | Quarterly | Founder | Founder, board | — | Donut
Break-even point | Volume or revenue at which profit is zero | Leading · planning | Derived | What has to be true to survive | Quarterly | Founder | Founder, board, investors | — | Chart with marker
CUSTOMER & SUPPORT  ·  15 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Net promoter score | Likelihood to recommend, −50 to 100 | Leading · loyalty | Survey tool | Whether they would advocate | Quarterly | CS lead | All | B2B SaaS 30–40 | Distribution
Customer satisfaction score | Satisfaction on a resolved interaction | Lagging · service | Support tool | Whether service holds | Monthly | CS lead | CS, ops | ≥ 85%, Klipfolio | Stat + trend line
Customer effort score | How hard it was to get the outcome | Leading · service | Survey tool | Friction, before it becomes churn | Quarterly | CS lead | CS, product | — | Stat
Customer retention rate | Customers who keep buying | Lagging · retention | CRM | Satisfaction, revealed not stated | Monthly | CS lead | Founder, board | Klipfolio | Stat + trend line
Customer churn rate | Customers lost in the period | Lagging · retention | CRM | The clearest failure signal | Monthly | CS lead | Founder, board | B2B < 1%/mo | Stat + trend line
Revenue churn | Revenue lost, net of expansion | Lagging · retention | Billing | Whether the losses matter | Monthly | Founder | Founder, board, investors | Negative is the target | Stat + trend line
Retention by cohort | Survival of each joining cohort | Lagging · retention | Billing | Whether onboarding is improving | Monthly | CS lead | Founder, product | — | Cohort matrix
Customer lifetime | Time a customer keeps buying | Lagging · retention | CRM | Loyalty, in duration | Quarterly | CS lead | Founder, board | Klipfolio | Distribution
Time to first value | Days from signature to first outcome | Leading · onboarding | Onboarding record | Whether onboarding works | Monthly | CS lead | CS, product | — | Distribution
Support ticket volume | Tickets per hundred customers | Lagging · service | Support tool | Whether the product creates work | Monthly | CS lead | CS, product | — | Trend line
First response time | Hours to first human reply | Lagging · service | Support tool | Whether support is present | Weekly | CS lead | CS | — | Distribution
First contact resolution | Issues resolved on the first contact | Lagging · service | Support tool | Whether support is effective | Monthly | CS lead | CS | Klipfolio | Gauge
Complaints resolved rate | Formal complaints closed | Lagging · service | Support tool | Whether escalations end | Monthly | CS lead | CS, founder | 96%, Klipfolio | Gauge
Expansion revenue | Growth within existing accounts | Leading · growth | Billing | Whether the base compounds | Quarterly | CS lead | Founder, board | — | Growth graph
Referral rate | Customers arriving via an existing one | Leading · growth | CRM | Advocacy, revealed not stated | Quarterly | CS lead | Founder | — | Stat

## 5 KPI Library C

5 · KPI LIBRARY — Product & Technology · People & Organisation · Fundraising
Candidate KPIs. The agent selects from these against the model and the sheet-2 limits.
Every KPI carries all eight required attributes plus the data view it is rendered in. A KPI without an owner, a source and a frequency is a number somebody produces once and never again. Benchmarks are cited or left blank — never invented.
PRODUCT & TECHNOLOGY  ·  13 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Monthly active users | Distinct users in the month | Leading · engagement | Product analytics | Whether the product is used | Monthly | Product lead | Product, founder | — | Growth graph
Daily active users | Distinct users in the day | Leading · engagement | Product analytics | Habitual use | Daily | Product lead | Product | — | Growth graph
DAU / MAU ratio | Engagement depth | Leading · engagement | Derived | Whether use is habitual or occasional | Monthly | Product lead | Product, founder | — | Gauge
Activation rate | New users reaching first value | Leading · onboarding | Product analytics | Whether onboarding lands | Weekly | Product lead | Product, CS | — | Funnel
Feature adoption | Users using a released feature | Leading · engagement | Product analytics | Whether shipping equals helping | Monthly | Product lead | Product, founder | — | Bar by feature
Core-job completion | Users completing the core job unaided | Leading · outcome | Product analytics | The F_05B stage test, continuously | Monthly | Product lead | Product, founder | — | Gauge
Session frequency | Sessions per active user | Leading · engagement | Product analytics | Depth of the habit | Monthly | Product lead | Product | — | Distribution
Release frequency | Releases shipped in the period | Leading · delivery | Repository / CI | Whether the build moves | Monthly | Product lead | Product, founder | — | Growth graph
Time to ship | Days from committed to released | Lagging · delivery | Repository | Whether the plan is deliverable | Monthly | Product lead | Product | — | Distribution
Defect escape rate | Defects found in production | Lagging · quality | Ticketing | Whether quality is real | Monthly | Product lead | Product | — | Trend line
Crash-free sessions | Sessions completing without failure | Lagging · quality | Monitoring | Whether the product is stable | Weekly | Product lead | Product, ops | ≥ 99% | Gauge
Roadmap adherence | Shipped / committed | Lagging · delivery | Project plan | Whether commitments mean anything | Quarterly | Product lead | Founder | — | Progress bar
Feature request backlog | Open requests, by theme | Leading · demand | Ticketing | What customers keep asking for | Monthly | Product lead | Product, CS | — | Distribution
PEOPLE & ORGANISATION  ·  14 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Headcount against plan | Filled / planned roles | Lagging · capacity | HR + F_04C7 | Whether the plan is executable | Monthly | Founder | Founder, board | — | Progress bar by function
Total workforce FTE | Full-time-equivalent headcount | Lagging · capacity | HR / payroll | Actual capacity against budget | Monthly | Founder | Founder, board | Klipfolio | Stat
Open roles | Positions unfilled | Leading · capacity | ATS | Where growth is constrained | Monthly | Founder | Founder | — | Table
Time to hire | Days from open to accepted | Lagging · efficiency | ATS | Whether hiring keeps up | Quarterly | Founder | Founder | — | Distribution
Cost per hire | Fully loaded recruiting cost | Lagging · cost | ATS + accounting | What growth in people costs | Quarterly | Founder | Founder | — | Stat
Job offer acceptance rate | Offers accepted / offers made | Lagging · efficiency | ATS | Whether the venture is attractive | Quarterly | Founder | Founder | Klipfolio | Gauge
Employee turnover rate | Employees leaving in the period | Lagging · retention | HR record | The most expensive number to ignore | Quarterly | Founder | Founder, board | < 10%, Klipfolio | Trend line
Regretted attrition | Leavers the venture wanted to keep | Lagging · retention | HR record | Whether the right people stay | Quarterly | Founder | Founder, board | — | Stat
Revenue per employee | Revenue / headcount | Lagging · efficiency | Accounting + HR | Whether scale is real or headcount | Quarterly | Founder | Founder, board, investors | — | Stat + trend line
Payroll headcount ratio | HR headcount / total headcount | Lagging · efficiency | HR record | Overhead of the people function | Annually | Founder | Founder | NetSuite | Stat
Agent-to-human ratio | Work done by agents against people | Leading · model | Platform + HR | The operating model, measured | Quarterly | Founder | Founder | — | Stat + trend line
Key-person concentration | Functions with a single holder | Leading · risk | F_04C7 | Bus-factor risk, named | Quarterly | Founder | Founder, board | — | Table
Employee engagement score | Periodic team survey result | Leading · retention | Survey tool | Whether people stay before they leave | Quarterly | Founder | Founder | — | Stat + trend line
Billable utilisation | Billable hours / available hours | Lagging · efficiency | Time tracking | Services capacity, monetised | Monthly | Ops lead | Founder, ops | 70–85% | Gauge
FUNDRAISING  ·  10 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Committed against target | Signed commitments / round size | Lagging · progress | F_06F | Whether the round closes | Weekly | Founder | Founder, board | — | Progress bar
Deals by stage | Count in each of the nine stages | Leading · pipeline | F_06F | Where the raise actually is | Weekly | Founder | Founder | — | Funnel
Investor meetings held | First meetings in the period | Leading · pipeline | F_06F | Whether the top of the raise is fed | Weekly | Founder | Founder | — | Growth graph
Backward moves | Deals that reversed a stage | Leading · risk | F_06F | The earliest signal a deal is dying | Weekly | Founder | Founder | — | Table
Days in stage | Median days a deal has sat | Leading · risk | F_06F | Stalling, before it becomes a pass | Weekly | Founder | Founder | < 30 days | Distribution
Pass reasons | Withdrawn grouped by cause | Lagging · diagnostic | F_06F | What the market is telling you | Monthly | Founder | Founder, board | — | Distribution
Re-engageable count | Prior passes whose reason has expired | Leading · pipeline | F_06F | What the last round left behind | Quarterly | Founder | Founder | — | Stat
Data-room engagement | Sections opened per investor | Leading · intent | F_06F access log | Who is actually reading | Weekly | Founder | Founder | — | Matrix
Valuation, current round | Pre-money on the live term sheet | Lagging · terms | F_06B | What the round prices at | Per round | Founder | Founder, board | MAGNiTT MENA | Stat
Dilution | Equity issued in the round | Lagging · terms | F_06C cap table | What the round costs the founders | Per round | Founder | Founder, board | 15–25% | Donut

## 6 KPI Library D

6 · KPI LIBRARY — Market Position · Impact & ESG · Governance & Risk
Candidate KPIs. The agent selects from these against the model and the sheet-2 limits.
Every KPI carries all eight required attributes plus the data view it is rendered in. A KPI without an owner, a source and a frequency is a number somebody produces once and never again. Benchmarks are cited or left blank — never invented.
MARKET POSITION  ·  7 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Market share | Held / serviceable market | Lagging · position | Market model + billing | Whether the ceiling is approached | Quarterly | Founder | Founder, board, investors | — | Donut + trend line
Serviceable market size | Recounted from source | Lagging · position | Registers, recounted | Whether the ceiling moved | Annually | Founder | Founder, board, investors | — | Stat
Price position | Index against the named comparison set | Lagging · position | F_04A landscape | Whether pricing is defensible | Quarterly | Founder | Founder | — | Index chart
Win rate vs named competitors | Head-to-head outcomes | Lagging · position | CRM | Whether the differentiator differentiates | Quarterly | Sales lead | Founder | — | Bar by competitor
Capability parity | Capabilities held / capabilities compared | Lagging · position | F_04A landscape | Where the product actually stands | Quarterly | Product lead | Founder, board | — | Matrix
New entrants | Competitors appearing in the period | Leading · risk | F_04A landscape | Whether the barrier is holding | Quarterly | Founder | Founder, board | — | Table
Category search trend | Demand for the category itself | Leading · demand | Search data | Whether the market is growing | Quarterly | Marketing lead | Founder | — | Growth graph
IMPACT & ESG  ·  9 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Outcome volume | Units of the defined outcome delivered | Lagging · IMP How Much | Ops + product | The change actually produced | Quarterly | Founder | Founder, board, investors | IRIS+ aligned | Stat + growth graph
Reach | People experiencing the outcome | Lagging · IMP Who | Ops + product | How many are affected | Quarterly | Founder | All | IRIS+ aligned | Stat + growth graph
Underserved share | Reach that is underserved | Lagging · IMP Who | Ops + segmentation | Whether it reaches those who need it | Annually | Founder | Founder, board | IRIS+ aligned | Donut
Depth of change | Magnitude per person reached | Lagging · IMP How Much | Survey + ops | Whether the change matters | Annually | Founder | Founder, board | IRIS+ aligned | Distribution
Duration of change | How long the outcome persists | Lagging · IMP How Much | Longitudinal survey | Whether the change lasts | Annually | Founder | Founder, board | IRIS+ aligned | Stat
Counterfactual estimate | Share that would have happened anyway | Lagging · IMP Contribution | Study or comparison | Whether the venture is additional | Annually | Founder | Founder, board | IMP guidance | Gauge
Impact risk register | Named risks with assessed likelihood | Leading · IMP Risk | Impact review | Whether the intended impact may not occur | Quarterly | Founder | Founder, board | IMP five types | Matrix
Carbon footprint | Emissions attributable to operations | Lagging · ESG | Ops + accounting | Environmental exposure | Annually | Founder | Founder, board, investors | GHG Protocol | Stat + trend line
ESG disclosure readiness | Requirements met / requirements applicable | Leading · ESG | F_04C6 legal | Whether disclosure obligations can be met | Annually | Founder | Founder, board, investors | FRA, ISSB | Gauge
GOVERNANCE & RISK  ·  8 candidates
KPI | Short description | Type | Data source | Purpose | Frequency | Owner | Who has access | Benchmark | Data view
Regulatory standing | Instruments held / instruments required | Lagging · compliance | F_04C6 legal | Whether the venture can lawfully operate | Quarterly | Founder | Founder, board, investors | — | Matrix
Open blocking findings | Findings that gate readiness | Leading · risk | F_02 / F_06E | What stands between here and a raise | Per cycle | Assessment agent | Founder, board | — | Table
Data-subject requests | PDPL requests received and served | Lagging · compliance | Legal record | Compliance in practice, not on paper | Quarterly | Founder | Founder | — | Stat
Contract exposure | Value under non-standard terms | Leading · risk | F_06C | Where the terms could hurt | Quarterly | Founder | Founder, board | — | Table
Insurance coverage | Cover held / identified exposure | Lagging · risk | Legal record | Whether the downside is capped | Annually | Founder | Founder, board | — | Gauge
Audit findings open | Unresolved findings from any review | Lagging · control | Review record | Whether issues actually get closed | Quarterly | Founder | Founder, board | — | Table
Security incidents | Breaches or near misses | Lagging · risk | Monitoring | Whether data is safe | Monthly | Product lead | Founder, board | — | Trend line
Key-person dependency | Functions with no cover | Leading · risk | F_04C7 | What breaks if one person leaves | Quarterly | Founder | Founder, board | — | Table

## 7 Data Views

7 · DATA VIEWS
How each number is shown, and why
A level, a trend, a split and a comparison are four different questions, and each has one right presentation. Fixing it here means F_07 Performance builds to a specification rather than inventing a chart per KPI.
THE VIEWS
View | Use for | Never use for
Stat | A single current number that matters on its own | Anything needing a trend to be readable
Stat + growth graph | A number whose direction matters as much as its level | A number with no history
Trend line | Movement of a rate over time | Comparing unrelated categories
Bar chart | Comparison across a small named set | More than about eight categories
Stacked bar | Composition of a total, over time or across a set | Parts that do not sum to a meaningful whole
Funnel | Progression through ordered stages | Any set without a natural order
Gauge | Position against a known target or ceiling | A number with no target
Progress bar | Completion against a fixed goal | An open-ended measure
Distribution | Spread and outliers, where the average misleads | A single headline figure
Cohort matrix | Behaviour of joining groups over time | Anything not grouped by entry period
Matrix | Two dimensions crossed, such as held against required | A single series
Bubble | Variance with magnitude, positive and negative | A simple ranked comparison
Waterfall | How a total is built up or eroded | A simple comparison
Table | Detail a reader will scan or export | A headline. Nobody reads a table for the answer.
CHOOSING THE VIEW
If the question is | Use
What is it now? | Stat
Is it going up or down? | Stat + growth graph, or trend line
How does it split? | Stacked bar or donut
Where do we lose people? | Funnel
Are we on target? | Gauge or progress bar
Is the average hiding something? | Distribution
Do later joiners behave differently? | Cohort matrix
What is covered and what is not? | Matrix
Which lines missed plan, and by how much? | Bubble
Why did the total change? | Waterfall
RULES
Rule | Reason
Never a pie chart with more than three slices | Humans compare angles badly. A bar says it correctly.
Bar and column axes start at zero | A truncated axis is a lie told with a true number.
Every view carries its period and its source | A chart without them cannot be checked, so it cannot be trusted.
Missing data is drawn as missing | Interpolating across a gap invents the value that mattered most.
One question per view | A chart answering two questions answers neither.
Thresholds are drawn on the view, not written beside it | A number with no visible threshold is decoration.

## 8 Model Variants

8 · MODEL VARIANTS
The KPI set changes with the business model
Not every venture measures the same things. A subscription business lives on retention, a product business on units and stock cover, a marketplace on both sides at once. The agent selects the variant first, then picks from the library against it.
Model | North star candidates | Adds | Drops or de-emphasises
Subscription / SaaS | Net revenue retention, weekly active accounts | MRR, ARR, NRR, logo and revenue churn, expansion revenue, cohort retention, CAC payback, DAU/MAU, Rule of 40 | Units sold, stock cover, average order value, inventory turnover
Product / e-commerce | Repeat purchase rate, contribution per order | Transactions count and value, average order value, units sold, inventory turnover, days inventory outstanding, return rate | MRR, NRR, seat expansion, DAU/MAU
Marketplace | Matched transactions per period | Both-side liquidity, take rate, supply and demand counts, match rate, time to match, repeat rate on both sides | Single-side retention read on its own
Services / agency | Billable utilisation and realised rate | Billable utilisation, realised rate, project margin, backlog cover, on-time delivery, revenue per employee | DAU/MAU, feature adoption, inventory turnover
Hardware / physical | Units shipped and warranty rate | Units shipped, landed cost, warranty and failure rate, supplier on-time, stock cover, fixed asset turnover | Session frequency, activation rate
Usage-based | Consumed units per account | Consumption per account, expansion within account, gross usage retention, overage share | Seat-based retention
Licensing / IP | Royalty income per agreement | Agreements signed, royalty income, territory coverage, renewal rate | CAC payback, DAU/MAU, inventory metrics
Non-profit / impact-led | Outcome volume per unit of funding | Outcome volume, reach, cost per outcome, funding runway, grant pipeline, counterfactual estimate | Revenue growth as the headline, LTV:CAC
HOW THE VARIANT IS CHOSEN
# | Step | Notes
1 | Read the revenue model from F_04B1 | Recurring, one-off, usage, outcome, task, or included
2 | Read the delivery model from F_04C5 | Digital, physical, service, or hybrid
3 | Select the variant, or state that it is a hybrid | A hybrid takes the union, then cuts to the sheet-2 limits
4 | Pick from the library against the variant | Everything not picked is recorded as deliberately excluded
5 | Present the set to the founder | HUMAN GATE
RULES
Rule | Reason
The variant is chosen before any KPI is picked | Picking first and rationalising after produces a generic dashboard.
A hybrid states both models, and why | "Hybrid" on its own explains nothing to the next reader.
Excluded KPIs are recorded with the reason | Otherwise the same argument is had every cycle.
A KPI that does not fit the model is dropped, not softened | A half-relevant metric is worse than a visible gap.

## 9 KPI Research

9 · KPI RESEARCH
Current standards and benchmarks, sourced before selecting
The library in sheets 3 to 6 is a starting position drawn from published KPI catalogues. It is not the answer. Before selecting, the agent researches what is currently standard for this venture’s model, sector and region, and finds a benchmark for each selected KPI. What a business measured in 2019 is not what it measures now, and a venture presenting stale KPIs to an investor signals it is not reading its own market.
THE RESEARCH STEP
# | What the agent does | Output
1 | Identify the revenue model, delivery model and sector from the venture record | The model variant, stated
2 | Research the KPI sets currently standard for that model and sector | A candidate set, each with its source
3 | Compare against the library, proposing additions and removals | A proposed set with a rationale per change
4 | Find a benchmark for each selected KPI: global, regional, then sector | Benchmark with source and date, or blank
5 | Check every selection against the sheet-2 limits | A set inside the caps
6 | Present additions, removals and benchmarks to the founder | HUMAN GATE
REFERENCE CATALOGUES
The starting library was built from these. The agent re-reads them, and anything more current, at each cycle rather than trusting the library.
Source | Covers | Used for
Klipfolio KPI examples | 100+ KPIs across marketing, sales, operations, project management, SaaS, finance, support, e-commerce, retail, social, HR, supply chain | The departmental spine of the library
NetSuite financial metrics | 30 financial KPIs with formulas, grouped profitability, liquidity, efficiency, valuation, leverage | Every financial KPI definition and formula
Qlik KPI examples | Cross-industry KPI definitions and dashboard patterns | Sector-specific operational metrics
MoreThanDigital | KPI meaning, definition and selection method | How to write a KPI that is actually actionable
ClickUp KPI examples | Departmental KPI sets and dashboard structures | Cross-checking department coverage
Zapier KPI examples | Practical KPI selection for small and growing teams | Keeping the set small enough to be used
BENCHMARK SOURCES, BY TIER
Tier | Sources | Use for
Global | SaaS Capital, OpenView, KeyBanc, Bessemer, a16z, ICONIQ | Subscription and SaaS benchmarks
Regional | MAGNiTT, Wamda, PitchBook MENA | Venture, funding and valuation benchmarks for this region
Local | FRA, CAPMAS, sector regulators and registries | Market sizing and compliance thresholds
Impact | IRIS+, IMP, GIIN, GHG Protocol | Impact and ESG metric definitions
Platform | Google, Meta, LinkedIn published engagement medians | Marketing channel benchmarks
Sector | Named industry associations and trade bodies | Operational metrics specific to the sector
Never | Blog posts with no stated method, vendor marketing, an LLM’s recollection | Nothing. These are not sources.
RULES
Rule | Reason
A benchmark without a citation is not recorded | It becomes folklore inside the venture within one quarter.
The date travels with the benchmark | A 2019 figure presented as current is a credibility failure in a diligence room.
Search global, regional and local, in that order | A US SaaS median applied to Cairo produces a target nobody can hit.
Sector benchmarks beat generic ones where both exist | A logistics venture measured on generic SaaS medians tells nobody anything.
Where no credible benchmark exists, leave it blank | Blank is honest. An invented figure will be believed.
The agent proposes, the founder approves | It is their business. They keep the pen on what gets measured.

## 10 Business Dashboard

10 · OVERALL BUSINESS DASHBOARD
The single view of the business. Deliberately short.
WHAT GOES ON IT
The dashboard is not every KPI. It is the small set that tells whoever is running the business whether it is working, and it should be readable in under a minute.
Element | Contains | Count
North star | The one metric that best represents the business working | 1
Health | Is the business alive — runway, cash, revenue | 3–4
Growth | Is it growing — new customers, expansion, pipeline | 3–4
Delivery | Is the promise being kept — SLA, quality, support load | 2–3
Leading indicators | What moves before the above | 2–3
Phase progress | Progress against the current phase end trigger | 1–2
Watch list | Anything currently outside threshold | Variable
Field per element | Required | Notes
metric | yes | From the KPI list. Nothing new appears here.
why_on_the_dashboard | yes | Why this and not another
threshold_display | yes | How good, acceptable and bad are shown
comparison | yes | Against target, against last period, or both
drill_down | where applicable | Where to look when it moves
THE NORTH STAR
Rule | Reason
One only | Two north stars is no north star
Represents value delivered, not revenue collected | Revenue lags and can be bought
Moves before revenue | It should predict, not confirm
Understood by everyone | Including someone who joined last week
WHAT DOES NOT GO ON IT
Excluded | Reason
Anything nobody would act on | It is on a functional report or nowhere
Vanity metrics | Impressions, followers, signups that never activate
Metrics with no threshold | A chart with no threshold is decoration
Anything only one function uses | Functional dashboards exist for that
More than roughly fifteen numbers | Beyond that nobody reads any of them

## 11 Tools & Consolidation

11 · TOOLS TO CONSOLIDATE & MONITOR
How the data gets from where it is created to where it is read.
THE CHAIN
Stage | Question | Field required
Create | Where does the number originate? | source_system
Collect | How does it get out? | collection_method
Consolidate | Where do the sources meet? | consolidation_layer
Present | Where is it read? | presentation_tool
Act | Who sees it and does what? | owner and decision
FIELDS PER TOOL
Field | Required | Notes
tool | yes | —
role_in_chain | yes | Create / collect / consolidate / present
covers | yes | Which KPIs and which functions
cost | yes | Monthly, and how it scales
effort_to_maintain | yes | The recurring cost nobody budgets for
ai_role | where applicable | Where AI reduces the manual collection or reporting burden
phase | yes | When it is introduced
replaces | where applicable | What it removes
SEQUENCING RULE
Stage of business | Appropriate BI stack | Not yet
Pre-proof | A spreadsheet, updated weekly by a named person | A BI platform
Early customers | Product analytics plus a spreadsheet plus a CRM | A data warehouse
Repeatable sale | Consolidation layer, automated collection, one dashboard | Custom pipelines
Scaling | Warehouse and proper BI tooling | —
A BI stack ahead of the business is a project that consumes engineering time and produces dashboards nobody opens. The right first tool is almost always a spreadsheet with an owner and a weekly cadence.
DATA QUALITY
Requirement | Means
Completeness | What share of the expected data actually arrives, monitored
Freshness | How old the number on the dashboard is, shown on the dashboard
One definition | A metric is calculated one way, everywhere, from one definition
Auditability | Any number can be traced back to its source
A named owner for the data itself | Data quality is a function, not an assumption
From December 2026 this sheet specifies the chain; it does not build it. The connection work — authorising each tool, read-only scopes, refresh and staleness — is handed to Business Setup & Integrations (F_05C) through the block below.
HANDOFF TO BUSINESS SETUP & INTEGRATIONS (F_05C)
Handed over | From this framework | F_05C does | Never
Each tool in the chain | intelligence.tools[]: tool, role_in_chain, phase, cost | Connects it when its phase arrives, with the founder's authorisation | Connects a tool ahead of its phase
Its category | intelligence.tools[].category: marketing / accounting / bi | Records it in integrations.connections[].category | Invents a category
What it feeds | intelligence.tools[].feeds[]: the KPI ids each tool supplies | Writes integrations.connections[].feeds[] and keeps refresh and stale_after | Feeds a KPI this framework did not select
KPIs with no source yet | intelligence.kpis[].exists_today = false | Proposes the connection that would supply it | Fills the gap with an estimate
WHO DOES WHAT
Party | Owns
Build › Setup · F_04C8 (this framework) | What is measured, the views, thresholds, owners and the tool chain per phase · intelligence.*
Build › Setup · F_05C | The connections themselves · integrations.*
Assessment › Venture Performance · F_07 | Reading the connections and rendering the Performance read · assessment.performance.*
The founder | Authorising every connection, read-only. Credentials are never held by an agent.

## Conclusion

CONCLUSION
Summary of the business intelligence structure. Required, at the end of the sub-section.
FIELDS
Field | Required | Notes
bi_summary | yes | 2–4 paragraphs. What is measured, why those and not others, and how it reaches a decision.
north_star | yes | The metric and why it represents the business working
kpi_count | yes | How many, across how many functions
what_requires_a_human | yes | Which signals cannot be instrumented and who collects them
what_does_not_exist_yet | yes | Which KPIs have no data source today
strongest_element | yes | Best supported
weakest_element | yes | Least supported
binding_constraint | where present | What limits measurement regardless of tooling
RULES
Rule | Reason
Prose, not bullets | A conclusion is an argument
No new evidence | Everything referenced appears in the sheets above
Name the weakest element explicitly | A summary that only states strengths is a pitch
State the binding constraint even where uncomfortable | Particularly where uncomfortable

## Method

METHOD
Step | Action | Output | Rule
1 | Set measurement principles. | intelligence.principles | Including single-source and proportionality.
2 | Select the north star. | intelligence.north_star | One. Influenceable, customer-proximate, ideally the billing basis.
3 | Build the KPI set across the seven categories. | intelligence.kpis | Four columns each. Decision column mandatory.
4 | Apply the decision-trigger test to every metric. | — | Cut anything that wouldn't change a decision.
5 | Pair every lagging metric with at least one leading indicator. | intelligence.kpis[].pairing | Otherwise problems are found too late.
6 | Set target, trigger level, action and owner for each. | intelligence.thresholds | Set in advance, calmly.
7 | Specify the tool stack per phase, not end-state, with each tool's category and the KPIs it feeds. | intelligence.tools | A spreadsheet is a legitimate phase-one answer.
8 | Set the review cadence, including the per-phase review. | intelligence.cadence | The per-phase review carries the exit and kill criteria.
9 | Map every claim from other frameworks to the metric that tests it. | intelligence.reconciliation | This is the framework's core purpose.
10 | Record instrumentation gaps with what would close them. | registers.gaps | An unmeasurable claim is an untestable assumption.
11 | Confirm every strategy objective and OKR has a source metric. | — | Flag any that don't as instrumentation work.
12 | Hand the tool chain to Business Setup & Integrations (F_05C). | intelligence.tools[].category · feeds[] | This framework never makes a connection. F_05C connects; the Performance read reads.
ORDER AND FINAL STEP
Step | Action
Order | Principles, then KPIs per function, then the dashboard drawn from them, then the tools.
Then | Test every KPI against the principles. Remove any with no decision attached.
Last | Write the conclusion.
Never | Put a metric on the dashboard that is not already a defined KPI.
Never | Specify a BI stack ahead of the stage of the business.


## Step Map

STEP MAP · ROUND 2 (FOUNDATION_04, Agent Build Standard)
Each method step marked code (rules are enough, run deterministically), single call (one model call), agent (judgement over several steps) or person (a human gate). First classification by the founding team, for the CTO to confirm when the agent is built.
Step | Action | Runs as
1 | Set measurement principles. | agent
2 | Select the north star. | agent
3 | Build the KPI set across the seven categories. | agent
4 | Apply the decision-trigger test to every metric. | agent
5 | Pair every lagging metric with at least one leading indicator. | agent
6 | Set target, trigger level, action and owner for each. | agent
7 | Specify the tool stack per phase, not end-state, with each tool's category and the KPIs it feeds. | agent
8 | Set the review cadence, including the per-phase review. | code
9 | Map every claim from other frameworks to the metric that tests it. | single call
10 | Record instrumentation gaps with what would close them. | code
11 | Confirm every strategy objective and OKR has a source metric. | agent
12 | Hand the tool chain to Business Setup & Integrations (F_05C). | code

## Elicitation

ELICITATION
F_04C8 · business intelligence
PURPOSE
KPIs are derived from the model and the operating plan. The founder confirms the north star, because it is the number the whole company will be pointed at.
PAUSE POINTS
After step | What the founder decides | The question asked | Options offered | If they choose otherwise
After KPI set | Which metric is the north star | This one measures whether behaviour changed, not whether the product was used. Is it the right one? | Confirm · choose another | A north star that measures usage rather than outcome is accepted only with the limitation recorded.
Where a KPI has no source | Whether to instrument it or drop it | Five of these have no data source yet. Instrument them, or drop them from the set? | Instrument (Setup connects it) · drop · leave declared | A KPI kept without a source is shown as unreportable rather than blank.
RULES
Rule | Reason
The agent asks only what is the founder's to decide | Selection, scope, price, risk appetite and trade-offs are founder decisions. Anything the agent can determine from evidence, it determines.
One question per pause | A pause carrying three questions gets one answer and two silent defaults.
Every question states what it changes downstream | A founder cannot weigh a decision whose consequence is hidden from them.
Options are real, and the recommended one is named | Presenting a recommendation as a neutral menu is a way of avoiding responsibility for it.
A choice against the recommendation is recorded, not argued | Once. The reasoning is already written down. The founder may know something the evidence does not carry.
The agent does not advance past an unanswered pause | A default taken silently becomes an assumption nobody remembers making.
Every answer is written to state with who gave it and when | A decision without provenance is indistinguishable from a guess later.
A KPI with no data source is declared, never quietly omitted | An unreportable metric on a dashboard is worse than an absent one.
NEVER ASKED
The agent must not ask | Because
Anything already in state | Re-asking signals the agent did not read the file, and invites an inconsistent second answer.
Anything a connected channel or uploaded document already answers | A fact from a source outranks a fact from memory.
A question whose answer the agent will override anyway | Asking for form and then ignoring the answer is worse than not asking.
For a number the framework is meant to compute | If the agent asks the founder for the market size, the framework has failed.
Which metrics they want to see | It produces vanity metrics. They are derived, then confirmed.

## Session

SESSION
F 04C8 Business Intelligence · the working session
PURPOSE
This framework is produced with the founder, one step at a time. Each step is drafted in full, shown in the panel, discussed, amended if needed, and only written to the Venture Context once the founder approves it.
THE LOOP — REPEATED ONCE PER STEP
# | Stage | Who | What happens
1 | Agent drafts | Agent | The step is produced in full, from state and evidence. Not a summary or an outline — the actual section.
2 | Draft opens in the panel | System | It appears in the right-hand panel marked DRAFT, beside the conversation, so the founder reads the work rather than a description of it.
3 | Agent states what it needs | Agent | One question, what it changes downstream, options with the recommendation named. See the Elicitation sheet.
4 | Founder reviews and responds | Founder | Approve, amend, or ask for a change. An amendment re-drafts the same step; it does not skip forward.
5 | Agent re-drafts if amended | Agent | The panel updates in place. The previous draft is kept and reachable, never overwritten silently.
6 | Approval commits | System | On approval the section is written to venture state and appears in the Venture Context. Until then it exists only as a draft.
WHAT EACH STEP PRODUCES AND WHERE IT LANDS
Step | Draft produced | On approval, commits to
1 BI Principles | What is measured and why, before what is displayed | intelligence.principles · 6.8
2 KPIs by Function | KPIs per function, each with a data source or declared as having none | intelligence.kpis · 6.8
3 Business Dashboard | The north star and the supporting set | intelligence.dashboard · 6.8
4 Tools & Consolidation | Where the data comes from and what is not yet instrumented | intelligence.tools · 6.8
APPROVAL RULES
Rule | Reason
Nothing reaches the Venture Context unapproved | A founder must be able to open their venture file and know every word in it was seen and accepted.
A draft is visible but clearly marked | Hiding the draft makes the conversation abstract. Presenting it as final makes approval meaningless.
Approval is per step, not per framework | A founder who must approve nine sections at once approves none of them.
An amendment re-drafts, it does not advance | The step is not complete until the founder is content with the section it produces.
Superseded drafts are kept and reachable | The reasoning behind a rejected version is often needed later, especially at reassessment.
Approval is recorded with who and when | A committed section without provenance is indistinguishable from a generated one.
RE-RUN AND STALENESS
Rule | Reason
Re-running a framework produces a new draft, never an in-place edit | The founder compares old against new and approves the change, rather than discovering it.
The panel shows what changed since the approved version | A silent re-write of an approved section is the fastest way to lose a founder's trust in the file.
A dependency change marks the section stale, it does not rewrite it | FOUNDATION_02 decides what goes stale. Staleness is a flag, not an instruction to act.
A stale section stays visible in the Venture Context, marked stale | Removing it hides the fact that the venture file has drifted.
VENTURE FILE TARGET
This framework writes to: Section 06 · Tactical Context, sub-section 6.8

## Decision Rules

DECISION RULES
Rule | Threshold | Action | Rationale
Decision-trigger test | Every metric names an action | Cut those that don't | Otherwise it is trivia with a dashboard.
One north star | Exactly one | Choose | Two north stars is no north star.
Single source | One system of record per metric | Block dual sources | Two sources produce two numbers and an argument.
Leading paired with lagging | Every lagging metric has a leading indicator | Add or flag | Lagging-only means problems are found too late.
Thresholds set in advance | Target, trigger, action, owner | Block if absent | A threshold set under pressure gets rationalised.
One owner per metric | Exactly one role | Block | Shared watching is no watching.
Proportionate count | Fits the team size — typically under 30 total | Cut lowest-value | A dashboard nobody reads is a cost.
Phase-appropriate tooling | Specified per phase | Reject end-state-only | An aspirational stack produces an unfollowed plan.
Per-phase review exists | Carries exit and kill criteria | Block if absent | Otherwise phases end because time passed.
Claims mapped | Every major claim has a testing metric | Flag gaps | This is the reconciliation purpose.
Instrumentation gaps recorded | With cost to close | Block silent omission | An unmeasurable claim never gets tested.
OKR coverage | Every OKR has a source metric | Flag instrumentation work | An unmeasurable key result cannot be managed.
Specify, never connect | Every tool in the chain | Hand to F_05C | One place makes connections; two places make two sets of credentials.
Every tool categorised | marketing / accounting / bi | Block the handoff without it | Setup and the Performance read both depend on it.

## Output Contract

OUTPUT CONTRACT
Field path | Type | Max | Confidence | Notes
intelligence.principles | array | 8 | —
intelligence.north_star | object | — | — | One metric, with rationale
intelligence.kpis | array | 30 | — | Name, definition, source, decision, frequency
intelligence.kpis[].pairing | object | — | — | Leading indicator for each lagging metric
intelligence.thresholds | array | — | — | Target, trigger, action, owner
intelligence.tools | array | — | — | Per phase, four layers
intelligence.tools[].category | enum | — | — | marketing / accounting / bi. Handed to F_05C.
intelligence.tools[].feeds | array | — | — | KPI ids the tool supplies. F_05C copies into integrations.connections[].feeds[].
intelligence.cadence | array | 4 | — | Daily, weekly, monthly, per phase
intelligence.reconciliation | array | — | — | Claim → testing metric → meaning of a gap
registers.gaps | array | — | — | Instrumentation gaps with cost to close
FIELDS
Field path | Type | Max | Confidence expected | Notes
intelligence.principles | array | 9 | — | Applied to every KPI
intelligence.kpis | array<kpi> | 30 | indicative | All thirteen fields required per KPI
intelligence.kpis[].data_source | string | — | — | Required. Where the number actually comes from.
intelligence.kpis[].decision_or_action | string | — | — | Required. A KPI with no action is removed.
intelligence.kpis[].exists_today | bool | — | — | If false, what must be built
intelligence.dashboard | object | — | indicative | North star plus 6 groups. Under 15 numbers.
intelligence.dashboard.north_star | string | — | indicative | One only. Value delivered, not revenue collected.
intelligence.tools | array | — | indicative | role_in_chain · cost · effort_to_maintain · phase
intelligence.data_quality | object | — | — | completeness · freshness · one definition · auditability · owner
intelligence.conclusion | object | — | indicative | See Conclusion sheet

## Quality & Anti-Patterns

QUALITY BAR & ANTI-PATTERNS
PASS CRITERIA
1 | One north star, with a stated rationale
2 | Every metric names the decision it enables
3 | Every metric has a single source and one owner
4 | Every lagging metric paired with a leading indicator
5 | Target, trigger level, action and owner set for each
6 | Metric count proportionate to team size
7 | Tool stack specified per phase
8 | Review cadence set, including a per-phase review carrying exit and kill criteria
9 | Every major claim from other frameworks mapped to a testing metric
10 | Instrumentation gaps recorded with cost to close
11 | Every strategy objective and OKR has a source metric or a flagged gap
12 | Every tool has a category and the KPIs it feeds, and the chain was handed to F_05C
ANTI-PATTERNS
Anti-pattern | Example | Why it fails
Vanity metrics | Page views, followers, logins | Nobody would do anything differently if they moved.
Undefined metrics | "Active users" with no definition | Two people will compute it differently.
Dual sources | "From the CRM or the spreadsheet" | Two numbers, one argument, no trust.
Lagging only | Revenue, churn, profit — nothing leading | Problems are discovered after they are expensive.
No thresholds | Metrics with targets but no trigger | Nobody knows when to act, so nobody does.
Thirty metrics for three people | A comprehensive dashboard | Nobody reads it. It becomes a cost.
Aspirational tooling | A full BI stack in phase one | Money spent on a problem that isn't binding yet.
No per-phase review | Only weekly and monthly | Phases end because time passed, not because the question was answered.
Unmapped claims | A financial model with no metric testing its assumptions | The assumptions are still there two years later, untested.
Silent instrumentation gaps | Listing metrics nobody can currently produce | The plan looks measurable and isn't.
Connecting from the plan | Asking the founder for a tool login during KPI selection | Connections are Setup's work, at the phase the tool is introduced.
Anti-pattern | Instead
A KPI with no decision attached | Remove it. A number that changes nothing should not be collected.
A KPI with no data source | It is a plan for a KPI, not a KPI
More than roughly thirty KPIs | The ones that matter are diluted by the ones that do not
A dashboard with more than fifteen numbers | Nobody reads any of them
Two north stars | Then there is no north star
Revenue as the north star | It lags and it can be bought. Use value delivered.
Metrics requiring a human omitted | Often the most predictive. Record them with a human collection method.
A BI platform specified pre-proof | A spreadsheet with an owner and a weekly cadence
A metric with no threshold | A chart with no threshold is decoration
Frequency faster than the decision can be made | Daily data on a quarterly decision is noise