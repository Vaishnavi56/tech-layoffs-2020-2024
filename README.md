# Decoding the Layoff Wave: Industry, Geography, and Timing in Tech's Toughest Years (2020–2024)

**Data Visualization — Final Individual Project**

## Overview

An analysis of 3,485 real-world tech-industry layoff events (March 2020 – February 2024), sourced from [layoffs.fyi](https://layoffs.fyi/) — the most cited public tracker of tech layoffs, used by NYT, Bloomberg, and Reuters. The dataset mixes numerical (headcount cut, % of workforce, funds raised), categorical (industry, funding stage), spatial (country/HQ), and temporal (date) attributes.

## Repository structure

```
├── notebook/
│   ├── tech_layoffs_analysis.ipynb   # Full EDA + 11 analytical questions, each with a Plotly visual
│   └── tech_layoffs_analysis.html    # Static HTML export of the notebook
├── dashboard/
│   ├── app.py                        # Streamlit dashboard (3 tabs, sidebar filters)
│   └── requirements.txt
├── presentation/
│   ├── Tech_Layoffs_2020-2024_Presentation.pptx
│   └── Tech_Layoffs_2020-2024_Presentation.pdf
└── data/
    └── layoffs_clean.csv             # Cleaned dataset used throughout
```

## Analytical questions answered

1. How did the monthly pace of layoffs evolve 2020–2024, and do the waves line up with known economic shocks?
2. Which industries lost the most jobs overall vs. by number of layoff events?
3. Does funding stage predict how deep (%) a company cuts?
4. Is there a relationship between capital raised and layoff size?
5. Which countries dominate layoffs, and how has that shifted year by year?
6. Which specific companies drove a disproportionate share of cuts?
7. Do layoffs cluster in particular months (seasonality)?
8. How did the industry mix of layoffs shift between the COVID era and the 2022–23 correction?
9. How does severity (%) compare between the US and the rest of the world over time?
10. Which industry × country combinations were hit hardest?
11. Do the biggest headline layoffs also carry the highest proportional severity?

## Running the dashboard locally

```bash
cd dashboard
pip install -r requirements.txt
streamlit run app.py
```

## Live deployment

- **Streamlit Community Cloud:** _[add URL after deploying]_
- **GitHub repo:** _[add URL after pushing]_

## Design principles applied

- Plotly only, no Matplotlib/Seaborn
- CVD-safe (Okabe-Ito) color palette throughout
- Decluttered charts: minimal gridlines, no chart-junk
- Titles state the takeaway, not just the variable names
- Muted grey for context + one highlight color for focus

## Data source & attribution

Data from [layoffs.fyi](https://layoffs.fyi/), created by Roger Lee, free to use with attribution. Accessed via Kaggle mirror `swaptr/layoffs-2022`.
