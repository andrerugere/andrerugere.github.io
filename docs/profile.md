# André Rugere

Senior Data Engineer · São José, Santa Catarina, Brazil (UTC-03:00)

8+ years of experience designing cloud data platforms and building data products. Strong background in cloud infrastructure, data modeling, workflow orchestration, data quality, and governance.

Email: andrerugere@gmail.com
LinkedIn: https://linkedin.com/in/andrerugere

## Experience

### OpenVPN — Senior Data Engineer

Oct 2022 — present

Leading the modernization of OpenVPN’s data platform and building data products to support business operations and decision-making.

Designing and operating OpenVPN’s data platform, from ingestion to query tuning. Orchestrating workflows with Cloud Composer (managed Apache Airflow), managing Cloud Run and Kafka jobs, and modeling warehouse data with dbt. Automating infrastructure with Terraform and Ansible, maintaining the OpenMetadata catalog for data governance, and mentoring engineers.

#### First Responder Agent

Designed and built an AI on-call agent that investigates data pipeline failures as soon as an alert reaches Slack. With read-only access, First Responder checks the failed job’s state, reviews logs and source code, and compares the failure with past incidents.

Within minutes, the on-call engineer gets a likely root cause and a recovery plan in the original Slack thread. The agent also opens a ticket to document the incident.

The agent takes no recovery action until an engineer clicks “Approve”. It then executes the approved plan using only predefined actions, such as rerunning a failed job or submitting a code change for review.

**Outcome**

Substantially reduced both time to first response and time to resolution for data pipeline incidents.

Technologies: Python, Vertex AI, Google ADK, Firebase, Cloud Run

#### HubSpot Reverse ETL

Built a reverse ETL pipeline to sync product sign-ups from BigQuery to HubSpot.

Automated a daily feed of new sign-ups from India to a reseller in 2026. Built a lead scoring strategy to provide the partner with qualified leads. Business sign-ups accounted for 98% of the leads that became paying customers.

The pipeline contributed directly to OpenVPN’s recurring revenue by helping the reseller convert product sign-ups into paid subscriptions.

**Outcome**

83% of customers acquired through the partner feed were still paying at the end of the reporting period. Despite cancellations, monthly recurring revenue from this group grew 20% to about $4,700 ($56,600 annualized).

Technologies: Go, Airflow, Cloud Run, BigQuery, HubSpot

#### Customer Value Prediction

Worked with Google to build machine learning models that estimate future customer spending and predict which free users are likely to upgrade to a paid plan.

Combined browsing and purchase history from Google Analytics in BigQuery. Trained a model in Vertex AI to rank visitors by expected spend, then checked those rankings against actual purchases.

Built a separate model in BigQuery ML to predict upgrades based on how often and how recently free users engaged with the product.

**Outcome**

Purchase data confirmed that the model identified high-value visitors. The predictions could help Sales prioritize prospects, Customer Success decide when to reach out to free users, and Finance forecast revenue from potential upgrades.

Technologies: Python, Machine Learning, BigQuery, Vertex AI, Google Analytics

#### Data Platform Modernization

Designed and built a serverless data platform on Google Cloud, migrating all legacy Perl pipelines from always-on VMs to ephemeral, containerized Go jobs on Cloud Run.

The architecture separates data ingestion and transformation into independent layers orchestrated by Apache Airflow. Go pipelines ingest data from multiple sources into BigQuery, preserving the original data structure. dbt handles data cleansing, deduplication and business logic, transforming raw data into analytics-ready datasets.

Developed a reusable Go framework that standardizes configuration, secrets management, retries, data loading and observability across pipelines. The framework simplifies onboarding new data sources through configuration-driven workflows, with built-in support for idempotent loads and automated data quality checks.

Provisioned isolated development and production environments using Terraform. Implemented a shared CI/CD pipeline in Bitbucket with automated testing, container builds and approval-based promotion to production. Workload Identity Federation enables keyless authentication across deployments.

**Outcome**

The migration is projected to reduce the number of production servers by about 60% and save roughly 150 engineering hours per year. Estimated annual savings from replacing VMs range from $1,000 to $5,000, depending on Cloud Run usage. Retiring the legacy PostgreSQL instance could save an additional $34,000 to $45,000 per year before accounting for added BigQuery costs.

Technologies: Go, Cloud Run, Apache Airflow, BigQuery, dbt, Terraform, CI/CD

#### Customer health and churn in Salesforce

Customer Success needed a way to decide which accounts to review first. Health and churn signals were most useful alongside the account records the team already used in Salesforce.

A reverse ETL workflow sends the results of the analysis back to Salesforce. Each account gets a priority for follow-up and an alert, so the team can move from a churn signal to the relevant customer record in the same tool.

**Outcome**

The first load assigned a priority and an alert to 3,407 accounts in Salesforce.

Technologies: Salesforce, Reverse ETL

### QuintoAndar — Data Engineer

Jun 2021 — Sep 2022

I built data pipelines and models for analytics.

I worked with product, engineering and analytics teams to define their data needs. I built production pipelines in Databricks and modeled datasets for reporting, business analytics and data science.

#### Distributed processing in Databricks

I built production pipelines for large datasets on QuintoAndar’s data platform. I used Airflow to orchestrate tasks and PySpark and Spark SQL to transform data in Databricks.

The processed datasets fed business reports and analytics.

Technologies: Airflow, PySpark, Spark SQL, Databricks

#### Dimensional models for analytics and data science

I used the teams’ requirements to design fact and dimension tables in star schemas. I curated the resulting data products for analysts and data scientists.

Technologies: Spark SQL, Databricks

### CELK Sistemas — Data Engineer

Jul 2020 — Jun 2021

I built BI products from data ingestion to dashboards.

I built and maintained ETL workflows in Python and SQL, using Airflow on AWS for orchestration. I modeled the PostgreSQL data warehouse and connected it to Power BI to deliver interactive dashboards and automated reports to customers.

#### Covidômetro de Florianópolis

Built the ETL pipeline for Covidômetro, the public COVID-19 dashboard for Florianópolis, Brazil. The city’s health department supplied the data, which its epidemiological surveillance team verified.

Used Apache Airflow to schedule and run data loads. Modeled the data in a cloud-hosted PostgreSQL warehouse and connected it to Power BI so residents could track case trends over time and explore an interactive map by neighborhood.

**Outcome**

Covidômetro served as an official source of COVID-19 data for Florianópolis. City health officials used its figures to brief the Municipal Health Council on the spread of the virus.

Technologies: Apache Airflow, PostgreSQL, Power BI

- [LinkedIn post](https://www.linkedin.com/posts/andrerugere_florian%C3%B3polis-agora-conta-com-um-dashboard-share-6670800030317740032-6vIn/)
- [Municipal Health Council](https://cms.pmf.sc.gov.br/?p=covid)

### Universidad de Deusto — Research Intern

Mar 2020 — Jun 2020

I modeled demand for electric vehicle charging.

In Spain, I researched the use of charging stations in Biscay. I analyzed usage patterns and built Python models for a platform that supported infrastructure planning and resource allocation.

#### Forecasting demand for charging stations

I analyzed charger usage patterns and built predictive models in Python. The forecasts were part of a platform for planning charging infrastructure and allocating resources.

Technologies: Python, Machine learning

### Neoway Business Solutions — Business Intelligence Analyst

Aug 2019 — Mar 2020

I built BI tools for businesses and public agencies.

I worked with clients including Raízen, Petrobras, PGE-SP and PagSeguro. I integrated databases, APIs and spreadsheets in QlikView, built dimensional models and optimized queries on large datasets.

#### Source integration and modeling in QlikView

The source data came from databases, APIs and spreadsheets. I built ETL pipelines in QlikView to integrate them.

I designed multidimensional star schemas and tuned queries across large analytical datasets.

Technologies: QlikView, ETL

### Softplan Planejamento e Sistemas — Business Intelligence Analyst · Project Assistant

Sep 2017 — Aug 2019

I moved from project support to leading BI projects.

I started as a project assistant, tracking team metrics and planning sprints. In September 2018, I became a BI analyst. I led the development of data marts and executive dashboards and trained business teams to run their own analyses.

#### Data marts and executive dashboards

I led BI projects from designing star-schema data marts to building executive dashboards. I used Pentaho Data Integration and SQL Server to integrate the source systems.

I trained business teams to use the BI tools and run their own analyses.

Technologies: Pentaho Data Integration, SQL Server

## Technical skills

- Languages: Python, SQL, Go, JavaScript, Node.js, Perl, PHP
- Data engineering: Apache Airflow, Spark, dbt, Databricks, Kafka, Trino, OpenMetadata
- Storage: BigQuery, PostgreSQL, MongoDB, Amazon S3, Google Cloud Storage
- Cloud & DevOps: GCP, AWS, Terraform, Ansible, Git, CI/CD
- BI & visualization: Power BI, Looker, Tableau, Data Studio, QlikView
