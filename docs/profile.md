# André Rugere

Senior Data Engineer · São José, Santa Catarina, Brazil (UTC-03:00)

8+ years of experience designing and operating cloud data platforms and production pipelines for analytics and machine learning. Strong background in distributed processing, data modeling and reliability.

Email: andrerugere@gmail.com
LinkedIn: https://linkedin.com/in/andrerugere

## Experience

### OpenVPN — Senior Data Engineer

Oct 2022 — present

Leading the modernization of OpenVPN’s data platform and building data products to support business operations and decision-making.

Designing and operating OpenVPN’s data platform, from ingestion to query tuning. Orchestrating workflows with Cloud Composer (managed Apache Airflow), managing Cloud Run and Kafka jobs, and modeling warehouse data with dbt. Automating infrastructure with Terraform and Ansible, maintaining the OpenMetadata catalog for data governance, and mentoring engineers.

#### First Responder Agent

AI Agent · Python · Google ADK

Designed and built an AI on-call agent that investigates data pipeline failures as soon as an alert reaches Slack. With read-only access, First Responder checks the failed job’s state, reviews logs and source code, and compares the failure with past incidents.

Within minutes, the on-call engineer gets a likely root cause and a recovery plan in the original Slack thread. The agent also opens a ticket to document the incident.

The agent takes no recovery action until an engineer clicks “Approve”. It then executes the approved plan using only predefined actions, such as rerunning a failed job or submitting a code change for review.

**Outcome**

Substantially reduced both time to first response and time to resolution for data pipeline incidents.

Technologies: Python, Vertex AI, Google ADK, Firebase, Cloud Run

#### ML Training Pipelines & Customer Value Prediction

Feature Engineering · Vertex AI · BigQuery ML

Built training datasets for two models in collaboration with Google. The first predicted how much each website visitor would spend over the next year. The second estimated whether a free user would upgrade within 30 days.

Aggregated Google Analytics 4 events in BigQuery into one record per visitor. The first year of browsing, checkout and purchase history supplied the features for Vertex AI AutoML. Total spending in the second year served as the target. Evaluated the model by comparing its visitor rankings with actual purchases.

For the upgrade model, built monthly snapshots in PostgreSQL capturing how recently and how often free users engaged with the product. Compared classifiers in BigQuery ML using time-based splits to limit data leakage and class weights to account for rare upgrades.

**Outcome**

A small group of top-ranked visitors accounted for most of the revenue observed in the evaluation period. The scores could help Sales prioritize prospects, Customer Success decide when to contact free users and Finance forecast revenue from upgrades.

Technologies: Python, Machine Learning, BigQuery, BigQuery ML, Vertex AI, Google Analytics

#### Data Platform Modernization

Serverless ELT · Go · Cloud Run · dbt

Designed and built a serverless data platform on Google Cloud, migrating legacy Perl pipelines from always-on VMs to ephemeral, containerized Go jobs on Cloud Run.

The architecture separates data ingestion and transformation into independent layers orchestrated by Apache Airflow. Go pipelines ingest data from multiple sources into BigQuery, preserving the original data structure. dbt handles data cleansing, deduplication and business logic, transforming raw data into analytics-ready datasets.

Developed a reusable Go framework that standardizes configuration, secrets management, retries, data loading and observability across pipelines. The framework simplifies onboarding new data sources through configuration-driven workflows, with built-in support for idempotent loads and automated data quality checks.

Provisioned isolated development and production environments using Terraform. Implemented a shared CI/CD pipeline in Bitbucket with automated testing, container builds and approval-based promotion to production. Workload Identity Federation enables keyless authentication across deployments.

**Outcome**

The migration is projected to reduce the number of production servers by about 60% and save roughly 150 engineering hours per year. Estimated annual savings from replacing VMs range from $1,000 to $5,000, depending on Cloud Run usage. Retiring the legacy PostgreSQL instance could save an additional $34,000 to $45,000 per year before accounting for added BigQuery costs.

Technologies: Go, Cloud Run, Apache Airflow, BigQuery, dbt, Terraform, CI/CD

#### Scaling Airflow & dbt Workflows

Cloud Composer · Astronomer Cosmos · CI/CD

Designed and maintained the orchestration and transformation layers of OpenVPN’s data warehouse, managing over 500 dbt models across BigQuery and PostgreSQL.

The daily transformation workflow took nearly 10 hours to complete, delaying the availability of data for reporting and analytics. A significant part of the overhead came from how dbt models were executed in Airflow. Each task started a separate dbt process and loaded the entire project, consuming additional memory and compute resources.

Improved execution efficiency through parallel processing, dependency management and worker configuration. Implemented Watcher Mode in Astronomer Cosmos so a single dbt process runs the entire build while Airflow tracks each model individually.

**Outcome**

Reduced daily processing time by 79% through workflow optimizations. In benchmarks, the full workflow ran in under an hour with Watcher Mode. Validated the results against production data and tested recovery from failures.

Technologies: Apache Airflow, dbt, Astronomer Cosmos, Cloud Composer, BigQuery, PostgreSQL, Bitbucket Pipelines

#### HubSpot Reverse ETL

Lead Scoring · BigQuery · Go

Built a reverse ETL pipeline to sync product sign-ups from BigQuery to HubSpot.

Automated a daily feed of new sign-ups from India to a reseller in 2026. Built a lead scoring strategy to provide the partner with qualified leads. Business sign-ups accounted for 98% of the leads that became paying customers.

The pipeline contributed directly to OpenVPN’s recurring revenue by helping the reseller convert product sign-ups into paid subscriptions.

**Outcome**

83% of customers acquired through the partner feed were still paying at the end of the reporting period. Despite cancellations, monthly recurring revenue from this group grew 20% to about $4,700 ($56,600 annualized).

Technologies: Go, Airflow, Cloud Run, BigQuery, HubSpot

### QuintoAndar — Data Engineer

Jun 2021 — Sep 2022

Built distributed pipelines and data models for Finance and Fraud Prevention.

As part of Analytics Engineering, worked with product teams, engineers and analysts to define reporting requirements. Built production pipelines for QuintoAndar’s lakehouse and delivered data products for analysts and data scientists.

The platform stored data in Amazon S3 and exposed it through Trino. Apache Atlas tracked metadata and lineage across datasets.

#### Distributed Data Processing in Databricks

PySpark · Airflow · SAP · Reverse ETL

Built integrations with databases, SAP and APIs to bring operational data into QuintoAndar’s lakehouse. Apache Airflow scheduled the pipelines and coordinated dependencies between ingestion and transformation jobs.

Used PySpark and Spark SQL on Databricks to process large datasets across Spark clusters. The resulting tables supported reporting and analysis through Trino.

Built reverse ETL pipelines to send curated data back to operational systems, making the same information available in the tools business teams used in their daily work.

Technologies: Apache Airflow, PySpark, Spark SQL, Databricks, Amazon S3, Trino, SAP

#### Data Models for Finance & Fraud Prevention

Star Schemas · Spark SQL · Databricks

Translated reporting requirements for Finance and Fraud Prevention into dimensional models. Designed star schemas for each domain, defining the grain of each fact table and the dimensions needed to explore it.

Implemented the models in Spark SQL on Databricks. Analysts could query the curated tables directly for reporting, and data scientists could reuse the same business definitions in their analyses.

Technologies: Spark SQL, Databricks, Dimensional Modeling, Star Schemas

### CELK Sistemas — Data Engineer

Jul 2020 — Jun 2021

Built BI products from data ingestion to Power BI dashboards.

Developed and maintained ETL pipelines in Python and SQL, using Apache Airflow on AWS for orchestration. Designed dimensional models in PostgreSQL and built interactive dashboards and automated reports in Power BI for customers.

#### Florianópolis COVID-19 Dashboard

Public Health · Airflow · Power BI

Designed and built the public COVID-19 dashboard for Florianópolis, Brazil, in Power BI. Residents could track case trends over time and explore an interactive map of cases by neighborhood.

Built the ETL pipeline in Apache Airflow and modeled the data in a cloud-hosted PostgreSQL warehouse. The city’s health department supplied the data, which its epidemiological surveillance team verified.

**Outcome**

The dashboard served as an official source of COVID-19 data for Florianópolis.

Technologies: Apache Airflow, PostgreSQL, Power BI

- [LinkedIn post](https://www.linkedin.com/posts/andrerugere_florian%C3%B3polis-agora-conta-com-um-dashboard-share-6670800030317740032-6vIn/)

### Universidad de Deusto — Research Intern

Mar 2020 — Jun 2020

I modeled demand for electric vehicle charging.

In Spain, I researched the use of charging stations in Biscay. I analyzed usage patterns and built Python models for a platform that supported infrastructure planning and resource allocation.

### Neoway Business Solutions — Business Intelligence Analyst

Aug 2019 — Mar 2020

Built QlikView applications for firms and public agencies.

Developed business intelligence applications for Raízen, Petrobras, PGE-SP and PagSeguro. Built ETL pipelines in QlikView to combine data from databases, APIs and spreadsheets.

Designed star schemas around each client’s reporting needs, defining the measures and dimensions used in their analyses. Optimized queries to reduce response times on large datasets.

### Softplan Planejamento e Sistemas — Business Intelligence Analyst · Project Assistant

Sep 2017 — Aug 2019

Progressed from project coordination to leading BI projects.

Joined Softplan as a Project Assistant, coordinating delivery, tracking team metrics and planning sprints. Moved into a Business Intelligence Analyst role in September 2018.

Led BI projects from data mart design to executive reporting. Built ETL pipelines with Pentaho Data Integration (Kettle) and SQL Server to integrate multiple data sources, then modeled the data using star schemas.

Designed executive dashboards and trained business teams to use BI tools to explore data and run their own analyses.

## Technical Skills

- Languages: Python, SQL, Go, JavaScript, Node.js, Perl, PHP
- Distributed Processing: Apache Spark, PySpark, Spark SQL, Databricks, Kafka, Trino
- Orchestration & Modeling: Apache Airflow, Cloud Composer, dbt, Dimensional Modeling, Reverse ETL
- Storage & Warehousing: BigQuery, PostgreSQL, Amazon S3, Google Cloud Storage, MongoDB
- Machine Learning & AI: Vertex AI, BigQuery ML, Google ADK, Feature Engineering
- Data Reliability: Row Count Reconciliation, Idempotent Loads, Automated Alerts, Incident Triage
- Data Governance: OpenMetadata, Apache Atlas, Data Cataloging, Data Lineage
- Cloud & DevOps: Google Cloud, AWS, Cloud Run, Terraform, Ansible, Git, CI/CD
- BI & Visualization: Power BI, Looker, Tableau, Data Studio, QlikView
