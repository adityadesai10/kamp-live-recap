# KAMP Live Shopping Recap

[Open the live demo](https://adityadesai10.github.io/kamp-live-recap/) · [Download the audit workbook](https://adityadesai10.github.io/kamp-live-recap/kamp-live-stream.xlsx)

The November 14, 2026 sample stream generated **$42,124.45 in GMV across 1,800 completed orders**. The strongest 10-minute block was **20:30–20:40 (UTC−05:00)**, with **$3,213.55** from 151 orders. The demo shows all 18 blocks, and the workbook traces the results to individual CSV rows.

## Top products by GMV

| Rank | Product | GMV |
| ---: | --- | ---: |
| 1 | Watercolor Pan Kit | $12,142.20 |
| 2 | Glitter Gel Pen Set (24 ct) | $6,299.40 |
| 3 | Mini Easel Bundle | $6,286.60 |

The top three accounted for **58.7%** of stream GMV. Watercolor Pan Kit led 16 of the 18 blocks, making it the pick for the next opening demo.

## How the orders were counted

GMV is quantity × unit price minus the line discount, in USD. The three-hour window was inferred as 19:00–22:00 from the order timestamps. Orders were grouped by their original order time, with each 10-minute block including its start and excluding its end.

| Source rows | Treatment |
| --- | --- |
| 1,800 completed sales | Included in GMV. |
| 111 cancellations | Counted as zero GMV because the sales were cancelled. |
| 88 unique refunds | Counted as zero GMV. The CSV gives no refund amount or date, so refund status was treated as a full reversal. |
| 1 exact duplicate | Dropped the second copy of `KO-10301`. The first copy stays classified as refunded. |
| 1 pre-stream test | Excluded `KO-TEST1` because it was marked as a test and fell before the stream. |
| 1 missing quantity | Excluded `KO-11100` to avoid guessing. Assuming one unit would add $6.00 to 20:30–20:40 and leave the product ranks unchanged. |

A dollar-formatted price was parsed as a number, a padded status was trimmed and lowercased, and a timestamp without an offset was interpreted in UTC−05:00. The workbook accounts for all **2,002 source rows**. The 10-minute totals and product totals each reconcile to **$42,124.45**. [KAMP sample CSV](https://agencykamp.com/careers/challenge/kamp-live-orders-sample.csv)

## Open locally

Open `index.html` in a browser. Keep `style.css`, `recap.js`, and `kamp-live-stream.xlsx` in the same folder.

## AI disclosure

- **AI wrote** the analysis code, workbook formulas, interactive recap, and README.
- **Applicant input** was the challenge brief and sample CSV.
- **One check on the AI output** was reconciling the 18 time blocks and the product totals to $42,124.45.
