# André Rugere

Senior Data Engineer · São José, Santa Catarina, Brazil (UTC-03:00)

8+ years of experience designing cloud data platforms and building data products. Strong background in cloud infrastructure, data modeling, workflow orchestration, data quality, and governance.

Email: andrerugere@gmail.com
LinkedIn: https://linkedin.com/in/andrerugere

## Experience

### OpenVPN — Senior Data Engineer

Oct 2022 — present

Leading the modernization of OpenVPN’s data platform and building data products to support business operations and decision-making.

Designing and operating the data platform, from ingestion and warehouse modeling to query tuning and data governance. Automating infrastructure with Terraform and Ansible, maintaining the OpenMetadata catalog, and mentoring engineers.

Partnering with Customer Success, Marketing, Product, and BI to turn warehouse data into account alerts, campaign feedback, and product adoption metrics.

#### Faster daily runs with Airflow and dbt

The main daily workflow took 9 hours and 38 minutes to refresh OpenVPN’s reporting data. The goal was to shorten the full run, from ingestion to the last warehouse transformation.

The work combined refactoring legacy pipelines with tuning queries over large datasets. Apache Airflow on Cloud Composer coordinates ingestion from databases, REST APIs, and cloud files. dbt transforms those inputs into warehouse models for reporting.

**Outcome**

Runtime dropped to about 2 hours, roughly 79% less time per run. The measurement predates the December 18 stability change.

Technologies: Apache Airflow, Cloud Composer, dbt

#### Incident tracking with First Responder AI

Monitoring surfaced production issues through alerts. Engineers also needed a ticket for each incident so they could track the investigation and record how the issue was resolved.

The First Responder AI agent connects alerting to incident tracking. When an alert requires follow-up, the agent opens a ticket for engineering review, removing the manual step between detection and investigation.

**Outcome**

The agent opened 44 incident tickets during the reporting period that began on October 23.

Technologies: First Responder AI agent, Automated alerting

#### Migrating production from SVN to Git

The move from Subversion to Git had two constraints. Engineers needed to trace production changes back to earlier commits, and hosts that depended on SVN needed to switch to Git.

The repository migration preserved the revision history in Git. The production rollout switched hosts to the new workflow. Bitbucket and CI/CD pipelines support automated testing and deployment of infrastructure changes.

**Outcome**

The migration preserved 5,619 commits and moved 21 production hosts to Git.

Technologies: Subversion, Git, Bitbucket, CI/CD

#### Customer health and churn in Salesforce

Customer Success needed a way to decide which accounts to review first. Health and churn signals were most useful alongside the account records the team already used in Salesforce.

A reverse ETL workflow sends the results of the analysis back to Salesforce. Each account gets a priority for follow-up and an alert, so the team can move from a churn signal to the relevant customer record in the same tool.

**Outcome**

The first load assigned a priority and an alert to 3,407 accounts in Salesforce.

Technologies: Salesforce, Reverse ETL

#### Conversion feedback for ad campaigns

Marketing needed to feed conversions recorded in business systems back to the ad platforms that ran the campaigns. A successful export alone could not tell the team how many events each platform received.

The reverse ETL workflow sends conversion events to Google Ads and Microsoft Advertising. The two platforms report different statuses, so the results track Google confirmations and Microsoft acceptances separately.

**Outcome**

In September, Google confirmed 1,221 conversions and Microsoft accepted 436.

Technologies: Google Ads, Microsoft Advertising, Reverse ETL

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

#### Data warehouse and automated reporting

I implemented ETL jobs in Python and SQL and orchestrated them using Airflow on AWS. I built the warehouse’s dimensional model in PostgreSQL.

I connected Power BI to the warehouse and created interactive dashboards and automated reports for customers.

Technologies: AWS, Airflow, Python, PostgreSQL, Power BI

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
