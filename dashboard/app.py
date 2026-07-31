import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go

st.set_page_config(page_title="Decoding the Layoff Wave", page_icon="📉", layout="wide")

# ---------- CVD-safe palette (Okabe-Ito), consistent with the notebook ----------
OKABE_ITO = {
    'blue': '#0072B2', 'orange': '#E69F00', 'grey': '#999999', 'green': '#009E73',
    'yellow': '#F0E442', 'sky': '#56B4E9', 'vermil': '#D55E00', 'purple': '#CC79A7',
}
HIGHLIGHT = OKABE_ITO['blue']
CONTEXT_GREY = '#BFBFBF'
ACCENT = OKABE_ITO['vermil']

TEMPLATE_LAYOUT = dict(
    font=dict(family='Arial, Helvetica, sans-serif', size=13, color='#222'),
    plot_bgcolor='white', paper_bgcolor='white',
    title=dict(font=dict(size=17, color='#111'), x=0.02, xanchor='left'),
    xaxis=dict(showgrid=False, showline=True, linecolor='#888', zeroline=False),
    yaxis=dict(showgrid=True, gridcolor='#eee', showline=False, zeroline=False),
    margin=dict(t=70, l=50, r=30, b=50),
)

@st.cache_data
def load_data():
    df = pd.read_csv("../data/layoffs_clean.csv", parse_dates=["date"])
    era_map = {2020: '2020 (COVID)', 2021: '2020 (COVID)', 2022: '2022-23 (Correction)',
               2023: '2022-23 (Correction)', 2024: '2024'}
    df['era'] = df['year'].map(era_map)
    df['region'] = np.where(df['country'] == 'United States', 'United States', 'Rest of World')
    return df

df = load_data()

# ---------------- Sidebar filters ----------------
st.sidebar.header("Filters")
years = sorted(df['year'].unique())
year_range = st.sidebar.select_slider("Year range", options=years, value=(years[0], years[-1]))

industries = sorted(df['industry'].unique())
sel_industries = st.sidebar.multiselect("Industry", industries, default=[])

countries = df['country'].value_counts().head(15).index.tolist()
sel_countries = st.sidebar.multiselect("Country (top 15 shown)", sorted(df['country'].unique()), default=[])

stage_opts = sorted(df['stage'].unique())
sel_stages = st.sidebar.multiselect("Funding stage", stage_opts, default=[])

# Apply filters
f = df[(df['year'] >= year_range[0]) & (df['year'] <= year_range[1])]
if sel_industries:
    f = f[f['industry'].isin(sel_industries)]
if sel_countries:
    f = f[f['country'].isin(sel_countries)]
if sel_stages:
    f = f[f['stage'].isin(sel_stages)]

st.sidebar.caption(f"{len(f):,} of {len(df):,} layoff events selected")

# ---------------- Header ----------------
st.title("📉 Decoding the Layoff Wave")
st.caption("Industry, geography, and timing in tech's toughest years (2020–2024) · Source: layoffs.fyi")

# ---------------- KPI row ----------------
k1, k2, k3, k4 = st.columns(4)
k1.metric("Employees laid off", f"{f['total_laid_off'].sum():,.0f}")
k2.metric("Layoff events", f"{len(f):,}")
k3.metric("Companies affected", f"{f['company'].nunique():,}")
med_pct = f['pct_laid_off'].median()
k4.metric("Median % of workforce cut", f"{med_pct:.0%}" if pd.notna(med_pct) else "N/A")

st.divider()

tab1, tab2, tab3 = st.tabs(["📈 Trends over time", "🏭 Industry & Country", "💰 Funding & Severity"])

with tab1:
    c1, c2 = st.columns([2, 1])
    with c1:
        f2 = f.copy()
        f2['month'] = f2['date'].dt.to_period('M').astype(str)
        monthly = f2.groupby('month', as_index=False)['total_laid_off'].sum()
        monthly['month_dt'] = pd.to_datetime(monthly['month'])
        monthly = monthly.sort_values('month_dt')
        fig = go.Figure()
        fig.add_trace(go.Scatter(x=monthly['month_dt'], y=monthly['total_laid_off'], mode='lines',
                                  line=dict(color=HIGHLIGHT, width=2.5), fill='tozeroy',
                                  fillcolor='rgba(0,114,178,0.1)'))
        fig.update_layout(TEMPLATE_LAYOUT, title="Monthly layoffs over time", height=420,
                           xaxis_title="", yaxis_title="Employees laid off")
        st.plotly_chart(fig, use_container_width=True)
    with c2:
        month_order = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
        f2 = f.copy()
        f2['month_name'] = f2['date'].dt.strftime('%b')
        seasonal = f2.groupby('month_name')['total_laid_off'].sum().reindex(month_order).fillna(0)
        fig = go.Figure(go.Bar(x=seasonal.values, y=seasonal.index, orientation='h',
                                marker_color=[HIGHLIGHT if v == seasonal.max() else CONTEXT_GREY for v in seasonal.values]))
        fig.update_layout(TEMPLATE_LAYOUT, title="Seasonality (all years combined)", height=420,
                           yaxis=dict(autorange='reversed'), xaxis_title="Employees laid off", yaxis_title="")
        st.plotly_chart(fig, use_container_width=True)

    era_industry = f.groupby(['era', 'industry'], as_index=False)['total_laid_off'].sum()
    top_ind = f.groupby('industry')['total_laid_off'].sum().sort_values(ascending=False).head(8).index.tolist()
    era_industry = era_industry[era_industry['industry'].isin(top_ind)]
    if not era_industry.empty:
        fig = px.bar(era_industry, x='total_laid_off', y='industry', color='era', orientation='h', barmode='group',
                     color_discrete_sequence=[OKABE_ITO['grey'], HIGHLIGHT, OKABE_ITO['vermil']],
                     category_orders={'industry': top_ind})
        fig.update_layout(TEMPLATE_LAYOUT, title="How the industry mix shifted across eras", height=460,
                           xaxis_title="Employees laid off", yaxis_title="", legend_title="")
        st.plotly_chart(fig, use_container_width=True)

with tab2:
    c1, c2 = st.columns(2)
    with c1:
        by_ind = f.groupby('industry')['total_laid_off'].sum().sort_values(ascending=False).head(12)
        fig = go.Figure(go.Bar(y=by_ind.index, x=by_ind.values, orientation='h',
                                marker_color=[HIGHLIGHT if i < 3 else CONTEXT_GREY for i in range(len(by_ind))]))
        fig.update_layout(TEMPLATE_LAYOUT, title="Top industries by total layoffs", height=460,
                           yaxis=dict(autorange='reversed'), xaxis_title="Employees laid off", yaxis_title="")
        st.plotly_chart(fig, use_container_width=True)
    with c2:
        by_country = f.groupby('country')['total_laid_off'].sum().sort_values(ascending=False).head(12)
        fig = go.Figure(go.Bar(y=by_country.index, x=by_country.values, orientation='h',
                                marker_color=[ACCENT if i < 3 else CONTEXT_GREY for i in range(len(by_country))]))
        fig.update_layout(TEMPLATE_LAYOUT, title="Top countries by total layoffs", height=460,
                           yaxis=dict(autorange='reversed'), xaxis_title="Employees laid off", yaxis_title="")
        st.plotly_chart(fig, use_container_width=True)

    top_c = f.groupby('country')['total_laid_off'].sum().sort_values(ascending=False).head(8).index.tolist()
    top_i = f.groupby('industry')['total_laid_off'].sum().sort_values(ascending=False).head(8).index.tolist()
    heat = f[f['country'].isin(top_c) & f['industry'].isin(top_i)]
    if not heat.empty:
        heat_p = heat.pivot_table(index='industry', columns='country', values='total_laid_off', aggfunc='sum', fill_value=0)
        heat_p = heat_p.reindex(index=top_i, columns=top_c)
        fig = go.Figure(data=go.Heatmap(z=heat_p.values, x=heat_p.columns, y=heat_p.index,
                                         colorscale=[[0, '#f5f5f5'], [0.5, OKABE_ITO['sky']], [1, OKABE_ITO['blue']]],
                                         colorbar=dict(title="Employees<br>laid off")))
        fig.update_layout(TEMPLATE_LAYOUT, title="Industry × Country heatmap", height=480)
        st.plotly_chart(fig, use_container_width=True)

    st.subheader("Top 15 single layoff events")
    top_companies = f.groupby(['company', 'industry', 'country'], as_index=False)['total_laid_off'].sum()
    top_companies = top_companies.sort_values('total_laid_off', ascending=False).head(15)
    st.dataframe(top_companies.rename(columns={'total_laid_off': 'employees_laid_off'}), use_container_width=True, hide_index=True)

with tab3:
    c1, c2 = st.columns(2)
    with c1:
        stage_df = f[f['pct_laid_off'].notna()]
        if not stage_df.empty:
            fig = px.box(stage_df, x='stage', y='pct_laid_off', color_discrete_sequence=[HIGHLIGHT])
            fig.update_traces(marker=dict(color=HIGHLIGHT, opacity=0.4), line=dict(color=HIGHLIGHT))
            fig.update_layout(TEMPLATE_LAYOUT, title="Severity (% cut) by funding stage", height=460,
                               xaxis_title="", yaxis_title="% of workforce laid off")
            fig.update_yaxes(tickformat='.0%')
            st.plotly_chart(fig, use_container_width=True)
    with c2:
        scatter_df = f[(f['funds_raised_m'] > 0) & (f['total_laid_off'] > 0)]
        if not scatter_df.empty:
            fig = px.scatter(scatter_df, x='funds_raised_m', y='total_laid_off', color='stage',
                              log_x=True, log_y=True, opacity=0.55,
                              color_discrete_sequence=px.colors.qualitative.Safe, hover_data=['company'])
            fig.update_layout(TEMPLATE_LAYOUT, title="Funds raised vs. employees laid off", height=460,
                               xaxis_title="Funds raised ($M, log)", yaxis_title="Employees laid off (log)",
                               legend_title="Stage")
            st.plotly_chart(fig, use_container_width=True)

    region_year = f[f['pct_laid_off'].notna()].groupby(['year', 'region'], as_index=False)['pct_laid_off'].median()
    if not region_year.empty:
        fig = px.line(region_year, x='year', y='pct_laid_off', color='region', markers=True,
                      color_discrete_sequence=[HIGHLIGHT, ACCENT])
        fig.update_layout(TEMPLATE_LAYOUT, title="US vs. Rest of World: median severity by year", height=420,
                           xaxis_title="", yaxis_title="Median % of workforce laid off", legend_title="")
        fig.update_yaxes(tickformat='.0%')
        fig.update_xaxes(dtick=1)
        st.plotly_chart(fig, use_container_width=True)

st.divider()
st.caption("Data: layoffs.fyi (via Kaggle mirror, swaptr/layoffs-2022) · Built with Streamlit + Plotly · CVD-safe Okabe-Ito palette")