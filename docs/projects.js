// Edit the English profile here. Run node build.cjs to refresh static files.
const profile = {
  "name": "André Rugere",
  "role": "Senior Data Engineer",
  "location": "São José, Santa Catarina, Brazil",
  "utcOffset": "-03:00",
  "summary": "8+ years of experience designing and operating cloud data platforms and production pipelines for analytics and machine learning. Strong background in distributed processing, data modeling and reliability.",
  "contact": {
    "email": "andrerugere@gmail.com",
    "linkedin": "https://linkedin.com/in/andrerugere"
  },
  "experience": [
    {
      "id": "openvpn",
      "company": "OpenVPN",
      "role": "Senior Data Engineer",
      "start": "2022-10",
      "end": null,
      "brief": "Leading the modernization of OpenVPN’s data platform and building data products to support business operations and decision-making.",
      "summary": "Designing and operating OpenVPN’s data platform, from ingestion to query tuning. Orchestrating workflows with Cloud Composer (managed Apache Airflow), managing Cloud Run and Kafka jobs, and modeling warehouse data with dbt. Automating infrastructure with Terraform and Ansible, maintaining the OpenMetadata catalog for data governance, and mentoring engineers.",
      "projects": [
        {
          "id": "pipeline-reliability",
          "title": "First Responder Agent",
          "subtitle": "AI Agent · Python · Google ADK",
          "paragraphs": [
            "Designed and built an AI on-call agent that investigates data pipeline failures as soon as an alert reaches Slack. With read-only access, First Responder checks the failed job’s state, reviews logs and source code, and compares the failure with past incidents.",
            "Within minutes, the on-call engineer gets a likely root cause and a recovery plan in the original Slack thread. The agent also opens a ticket to document the incident.",
            "The agent takes no recovery action until an engineer clicks “Approve”. It then executes the approved plan using only predefined actions, such as rerunning a failed job or submitting a code change for review."
          ],
          "outcome": "Substantially reduced both time to first response and time to resolution for data pipeline incidents.",
          "stack": [
            "Python",
            "Vertex AI",
            "Google ADK",
            "Firebase",
            "Cloud Run"
          ]
        },
        {
          "id": "customer-value-prediction",
          "title": "ML Training Pipelines & Customer Value Prediction",
          "subtitle": "Feature Engineering · Vertex AI · BigQuery ML",
          "paragraphs": [
            "Built training datasets for two models in collaboration with Google. The first predicted how much each website visitor would spend over the next year. The second estimated whether a free user would upgrade within 30 days.",
            "Aggregated Google Analytics 4 events in BigQuery into one record per visitor. The first year of browsing, checkout and purchase history supplied the features for Vertex AI AutoML. Total spending in the second year served as the target. Evaluated the model by comparing its visitor rankings with actual purchases.",
            "For the upgrade model, built monthly snapshots in PostgreSQL capturing how recently and how often free users engaged with the product. Compared classifiers in BigQuery ML using time-based splits to limit data leakage and class weights to account for rare upgrades."
          ],
          "outcome": "A small group of top-ranked visitors accounted for most of the revenue observed in the evaluation period. The scores could help Sales prioritize prospects, Customer Success decide when to contact free users and Finance forecast revenue from upgrades.",
          "stack": [
            "Python",
            "Machine Learning",
            "BigQuery",
            "BigQuery ML",
            "Vertex AI",
            "Google Analytics"
          ]
        },
        {
          "id": "data-platform-modernization",
          "title": "Data Platform Modernization",
          "subtitle": "Serverless ELT · Go · Cloud Run · dbt",
          "paragraphs": [
            "Designed and built a serverless data platform on Google Cloud, migrating legacy Perl pipelines from always-on VMs to ephemeral, containerized Go jobs on Cloud Run.",
            "The architecture separates data ingestion and transformation into independent layers orchestrated by Apache Airflow. Go pipelines ingest data from multiple sources into BigQuery, preserving the original data structure. dbt handles data cleansing, deduplication and business logic, transforming raw data into analytics-ready datasets.",
            "Developed a reusable Go framework that standardizes configuration, secrets management, retries, data loading and observability across pipelines. The framework simplifies onboarding new data sources through configuration-driven workflows, with built-in support for idempotent loads and automated data quality checks.",
            "Provisioned isolated development and production environments using Terraform. Implemented a shared CI/CD pipeline in Bitbucket with automated testing, container builds and approval-based promotion to production. Workload Identity Federation enables keyless authentication across deployments."
          ],
          "outcome": "The migration is projected to reduce the number of production servers by about 60% and save roughly 150 engineering hours per year. Estimated annual savings from replacing VMs range from $1,000 to $5,000, depending on Cloud Run usage. Retiring the legacy PostgreSQL instance could save an additional $34,000 to $45,000 per year before accounting for added BigQuery costs.",
          "stack": [
            "Go",
            "Cloud Run",
            "Apache Airflow",
            "BigQuery",
            "dbt",
            "Terraform",
            "CI/CD"
          ]
        },
        {
          "id": "data-platform",
          "title": "Scaling Airflow & dbt Workflows",
          "subtitle": "Cloud Composer · Astronomer Cosmos · CI/CD",
          "paragraphs": [
            "Designed and maintained the orchestration and transformation layers of OpenVPN’s data warehouse, managing over 500 dbt models across BigQuery and PostgreSQL.",
            "The daily transformation workflow took nearly 10 hours to complete, delaying the availability of data for reporting and analytics. A significant part of the overhead came from how dbt models were executed in Airflow. Each task started a separate dbt process and loaded the entire project, consuming additional memory and compute resources.",
            "Improved execution efficiency through parallel processing, dependency management and worker configuration. Implemented Watcher Mode in Astronomer Cosmos so a single dbt process runs the entire build while Airflow tracks each model individually."
          ],
          "outcome": "Reduced daily processing time by 79% through workflow optimizations. In benchmarks, the full workflow ran in under an hour with Watcher Mode. Validated the results against production data and tested recovery from failures.",
          "stack": [
            "Apache Airflow",
            "dbt",
            "Astronomer Cosmos",
            "Cloud Composer",
            "BigQuery",
            "PostgreSQL",
            "Bitbucket Pipelines"
          ]
        },
        {
          "id": "hubspot-reverse-etl",
          "title": "HubSpot Reverse ETL",
          "subtitle": "Lead Scoring · BigQuery · Go",
          "paragraphs": [
            "Built a reverse ETL pipeline to sync product sign-ups from BigQuery to HubSpot.",
            "Automated a daily feed of new sign-ups from India to a reseller in 2026. Built a lead scoring strategy to provide the partner with qualified leads. Business sign-ups accounted for 98% of the leads that became paying customers.",
            "The pipeline contributed directly to OpenVPN’s recurring revenue by helping the reseller convert product sign-ups into paid subscriptions."
          ],
          "outcome": "83% of customers acquired through the partner feed were still paying at the end of the reporting period. Despite cancellations, monthly recurring revenue from this group grew 20% to about $4,700 ($56,600 annualized).",
          "stack": [
            "Go",
            "Airflow",
            "Cloud Run",
            "BigQuery",
            "HubSpot"
          ]
        }
      ]
    },
    {
      "id": "quintoandar",
      "company": "QuintoAndar",
      "role": "Data Engineer",
      "start": "2021-06",
      "end": "2022-09",
      "brief": "Built distributed pipelines and data models for Finance and Fraud Prevention.",
      "summary": "As part of Analytics Engineering, worked with product teams, engineers and analysts to define reporting requirements. Built production pipelines for QuintoAndar’s lakehouse and delivered data products for analysts and data scientists.\n\nThe platform stored data in Amazon S3 and exposed it through Trino. Apache Atlas tracked metadata and lineage across datasets.",
      "projects": [
        {
          "id": "spark-pipelines",
          "title": "Distributed Data Processing in Databricks",
          "subtitle": "PySpark · Airflow · SAP · Reverse ETL",
          "paragraphs": [
            "Built integrations with databases, SAP and APIs to bring operational data into QuintoAndar’s lakehouse. Apache Airflow scheduled the pipelines and coordinated dependencies between ingestion and transformation jobs.",
            "Used PySpark and Spark SQL on Databricks to process large datasets across Spark clusters. The resulting tables supported reporting and analysis through Trino.",
            "Built reverse ETL pipelines to send curated data back to operational systems, making the same information available in the tools business teams used in their daily work."
          ],
          "stack": [
            "Apache Airflow",
            "PySpark",
            "Spark SQL",
            "Databricks",
            "Amazon S3",
            "Trino",
            "SAP"
          ]
        },
        {
          "id": "dimensional-models",
          "title": "Data Models for Finance & Fraud Prevention",
          "subtitle": "Star Schemas · Spark SQL · Databricks",
          "paragraphs": [
            "Translated reporting requirements for Finance and Fraud Prevention into dimensional models. Designed star schemas for each domain, defining the grain of each fact table and the dimensions needed to explore it.",
            "Implemented the models in Spark SQL on Databricks. Analysts could query the curated tables directly for reporting, and data scientists could reuse the same business definitions in their analyses."
          ],
          "stack": [
            "Spark SQL",
            "Databricks",
            "Dimensional Modeling",
            "Star Schemas"
          ]
        }
      ]
    },
    {
      "id": "celk",
      "company": "CELK Sistemas",
      "role": "Data Engineer",
      "start": "2020-07",
      "end": "2021-06",
      "brief": "Built BI products from data ingestion to Power BI dashboards.",
      "summary": "Developed and maintained ETL pipelines in Python and SQL, using Apache Airflow on AWS for orchestration. Designed dimensional models in PostgreSQL and built interactive dashboards and automated reports in Power BI for customers.",
      "projects": [
        {
          "id": "covidometro-florianopolis",
          "title": "Florianópolis COVID-19 Dashboard",
          "subtitle": "Public Health · Airflow · Power BI",
          "paragraphs": [
            "Designed and built the public COVID-19 dashboard for Florianópolis, Brazil, in Power BI. Residents could track case trends over time and explore an interactive map of cases by neighborhood.",
            "Built the ETL pipeline in Apache Airflow and modeled the data in a cloud-hosted PostgreSQL warehouse. The city’s health department supplied the data, which its epidemiological surveillance team verified."
          ],
          "outcome": "The dashboard served as an official source of COVID-19 data for Florianópolis.",
          "stack": [
            "Apache Airflow",
            "PostgreSQL",
            "Power BI"
          ],
          "links": [
            {
              "label": "LinkedIn post",
              "url": "https://www.linkedin.com/posts/andrerugere_florian%C3%B3polis-agora-conta-com-um-dashboard-share-6670800030317740032-6vIn/"
            }
          ]
        }
      ]
    },
    {
      "id": "deusto",
      "company": "Universidad de Deusto",
      "role": "Research Intern",
      "start": "2020-03",
      "end": "2020-06",
      "brief": "I modeled demand for electric vehicle charging.",
      "summary": "In Spain, I researched the use of charging stations in Biscay. I analyzed usage patterns and built Python models for a platform that supported infrastructure planning and resource allocation.",
      "projects": []
    },
    {
      "id": "neoway",
      "company": "Neoway Business Solutions",
      "role": "Business Intelligence Analyst",
      "start": "2019-08",
      "end": "2020-03",
      "brief": "Built QlikView applications for firms and public agencies.",
      "summary": "Developed business intelligence applications for Raízen, Petrobras, PGE-SP and PagSeguro. Built ETL pipelines in QlikView to combine data from databases, APIs and spreadsheets.\n\nDesigned star schemas around each client’s reporting needs, defining the measures and dimensions used in their analyses. Optimized queries to reduce response times on large datasets.",
      "projects": []
    },
    {
      "id": "softplan",
      "company": "Softplan Planejamento e Sistemas",
      "role": "Business Intelligence Analyst · Project Assistant",
      "start": "2017-09",
      "end": "2019-08",
      "brief": "Progressed from project coordination to leading BI projects.",
      "summary": "Joined Softplan as a Project Assistant, coordinating delivery, tracking team metrics and planning sprints. Moved into a Business Intelligence Analyst role in September 2018.\n\nLed BI projects from data mart design to executive reporting. Built ETL pipelines with Pentaho Data Integration (Kettle) and SQL Server to integrate multiple data sources, then modeled the data using star schemas.\n\nDesigned executive dashboards and trained business teams to use BI tools to explore data and run their own analyses.",
      "projects": []
    }
  ],
  "skills": {
    "Languages": [
      "Python",
      "SQL",
      "Go",
      "JavaScript",
      "Node.js",
      "Perl",
      "PHP"
    ],
    "Distributed Processing": [
      "Apache Spark",
      "PySpark",
      "Spark SQL",
      "Databricks",
      "Kafka",
      "Trino"
    ],
    "Orchestration & Modeling": [
      "Apache Airflow",
      "Cloud Composer",
      "dbt",
      "Dimensional Modeling",
      "Reverse ETL"
    ],
    "Storage & Warehousing": [
      "BigQuery",
      "PostgreSQL",
      "Amazon S3",
      "Google Cloud Storage",
      "MongoDB"
    ],
    "Machine Learning & AI": [
      "Vertex AI",
      "BigQuery ML",
      "Google ADK",
      "Feature Engineering"
    ],
    "Data Reliability": [
      "Row Count Reconciliation",
      "Idempotent Loads",
      "Automated Alerts",
      "Incident Triage"
    ],
    "Data Governance": [
      "OpenMetadata",
      "Apache Atlas",
      "Data Cataloging",
      "Data Lineage"
    ],
    "Cloud & DevOps": [
      "Google Cloud",
      "AWS",
      "Cloud Run",
      "Terraform",
      "Ansible",
      "Git",
      "CI/CD"
    ],
    "BI & Visualization": [
      "Power BI",
      "Looker",
      "Tableau",
      "Data Studio",
      "QlikView"
    ]
  }
};

function month(value) {
  if (value === null) return 'present';
  const [y,m] = value.split('-');
  return 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[Number(m)-1]+' '+y;
}
function period(job) { return month(job.start)+' — '+month(job.end); }
function asMarkdown(data) {
  const lines = ['# '+data.name, '', data.role+' · '+data.location+' (UTC'+data.utcOffset+')', '',
    data.summary, '', 'Email: '+data.contact.email, 'LinkedIn: '+data.contact.linkedin, '', '## Experience'];
  for (const job of data.experience) {
    lines.push('', '### '+job.company+' — '+job.role, '', period(job), '', job.brief, '', job.summary);
    for (const p of job.projects) {
      lines.push('', '#### '+p.title, '', p.subtitle, '', p.paragraphs.join('\n\n'), '');
      if(p.outcome)lines.push('**Outcome**', '', p.outcome, '');
      lines.push('Technologies: '+p.stack.join(', '));
      if(p.links)lines.push('',...p.links.map(link=>'- ['+link.label+']('+link.url+')'));
    }
  }
  lines.push('', '## Technical Skills', '');
  for (const [category,items] of Object.entries(data.skills)) lines.push('- '+category+': '+items.join(', '));
  return lines.join('\n')+'\n';
}
const files={'md':asMarkdown(profile),'json':JSON.stringify(profile,null,2)+'\n'};
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const html=escapeText;
const icon=name=>'<svg class="icon-'+name+'" aria-hidden="true"><use href="#'+name+'"/></svg>';
// The diagrams summarize the narrative. The same facts are readable in the text exports.
const workflows = {
  'pipeline-reliability': [
    ['alert', 'Slack alert'], ['bot', 'Read-only investigation'],
    ['ticket', 'Diagnosis and ticket'], ['approval', 'Human approval'], ['run-job', 'Execute approved plan']
  ],
  'hubspot-reverse-etl': [
    ['event', 'Sign-ups in BigQuery'], ['priority', 'Lead scoring'],
    ['send', 'HubSpot sync'], ['ads', 'Daily reseller feed']
  ],
  'customer-value-prediction': [
    ['pulse', 'GA4 events in BigQuery'], ['host', 'Visitor features and spend labels'],
    ['branch', 'Training, validation and test sets'], ['priority', 'Vertex AI spend ranking'],
    ['event', 'Comparison with actual purchases']
  ],
  'covidometro-florianopolis': [
    ['pulse', 'Verified health data'], ['branch', 'Scheduled ETL in Airflow'],
    ['host', 'PostgreSQL data warehouse'], ['event', 'Public Power BI dashboard']
  ],
  'data-platform': [
    ['branch', 'Bitbucket Pipelines', 'CI/CD & Validation'],
    ['host', 'Cloud Composer', 'Apache Airflow'],
    ['run-job', 'Astronomer Cosmos', 'dbt Orchestration'],
    ['archive', 'BigQuery & PostgreSQL'],
    ['event', 'Analytics & Reporting']
  ],
  'spark-pipelines': [
    ['host', 'Databases, SAP and APIs'], ['branch', 'Airflow orchestration'],
    ['run-job', 'Spark on Databricks'], ['archive', 'Amazon S3'],
    ['send', ['Analytics via Trino', 'Reverse ETL']]
  ]
};
function diagram(id){
  if(id==='data-platform-modernization'){
    const layers=[
      ['branch', 'Orchestration', 'Apache Airflow'],
      ['run-job', 'Ingestion', 'Go on Cloud Run'],
      ['archive', 'Data warehouse', 'BigQuery'],
      ['priority', 'Transformation', 'dbt'],
      ['host', 'Infrastructure & delivery', 'Terraform · CI/CD']
    ];
    return `<figure class="architecture"><figcaption>Platform architecture</figcaption>
      <dl class="layers">${layers.map(([symbol,label,tools])=>`<div><dt>${icon(symbol)}${html(label)}</dt><dd>${html(tools)}</dd></div>`).join('')}</dl>
    </figure>`;
  }
  const stages=workflows[id];
  if(!stages)return '';
  return `<figure class="flow"><figcaption>${id==="customer-value-prediction"?"Visitor value workflow":"Workflow"}</figcaption>
    <ol role="list">${stages.map(([symbol,label,detail])=>`<li>${icon(symbol)}
      ${Array.isArray(label)
        ? '<span class="destinations">'+label.map(text=>'<span>'+html(text)+'</span>').join('')+'</span>'
        : '<span>'+html(label)+(detail?'<small>'+html(detail)+'</small>':'')+'</span>'}
    </li>`).join('')}</ol>
  </figure>`;
}
// Optional short copy for collapsed entries in narrow columns.
const compactBrief = {
  openvpn: 'Leading the modernization of OpenVPN’s data platform.',
  quintoandar: 'Built data models for Finance and Fraud Prevention.'
};
function paragraphsHTML(paragraphs){
  return paragraphs.map(par=>'<p>'+html(par)+'</p>').join('');
}
function jobMarkup(job){
  const short = compactBrief[job.id];
  const brief = short
    ? '<span class="brief-full">'+html(job.brief)+'</span><span class="brief-short">'+html(short)+'</span>'
    : html(job.brief);
  const n=job.projects.length;
  const label=n ? n+' '+(n===1?'project':'projects') : 'Details';
  return `<details class="job" id="${html(job.id)}">
    <summary>
      <span class="folder">${icon('folder')}${icon('open-folder')}</span>
      <span class="company"><strong>${html(job.company)}</strong><span class="role-name">${html(job.role)}</span></span>
      <span class="brief">${brief}</span>
      <span class="dates">${period(job)}</span>
      <span class="toggle"><span>${label}</span>${icon('plus')}${icon('minus')}</span>
    </summary>
    <div class="description">
      <div class="record">
        <section><h3>${['openvpn','quintoandar'].includes(job.id)?'Responsibilities':'My role'}</h3>${job.summary.split('\n\n').map(par=>'<p>'+html(par)+'</p>').join('')}</section>${n ? `
        <section class="directory">
          <h3>Projects</h3>
          <ul>${job.projects.map(p=>`<li><button type="button" class="file" aria-expanded="false" aria-controls="${html(p.id)}">${icon('file')}<span class="file-label"><span>${html(p.title)}</span><small>${html(p.subtitle)}</small></span>${icon('plus')}${icon('minus')}</button></li>`).join('')}</ul>
        </section>` : ''}
      </div>${job.projects.map(p=>`
      <article id="${html(p.id)}" class="project" tabindex="-1" aria-labelledby="title-${html(p.id)}" hidden>
        <div class="file-title">${icon('file')}<h4 id="title-${html(p.id)}">${html(p.title)}</h4>
          <button type="button" class="close" aria-label="Close project">${icon('close')}</button>
        </div>
        <div class="sheet">
          <div>${paragraphsHTML(p.paragraphs)}
            ${p.outcome?'<h5 class="outcome">Outcome</h5><p>'+html(p.outcome)+'</p>':''}${p.links?'<div class="project-links">'+p.links.map(link=>'<a href="'+html(link.url)+'" target="_blank" rel="noopener noreferrer">'+html(link.label)+icon('out')+'</a>').join('')+'</div>':''}</div>
          <aside>${diagram(p.id)}<h5>Technologies</h5><p>${p.stack.map(escapeText).join(' · ')}</p>
          <button type="button" class="copy">${icon('chain')}<span aria-live="polite">Copy project link</span></button></aside>
        </div>
      </article>`).join('')}
    </div>
  </details>`;
}
function jobsHTML(){return profile.experience.map(jobMarkup).join('\n')}
function skillsHTML(){return Object.entries(profile.skills).map(([k,v])=>'<dt>'+html(k)+'</dt><dd>'+html(v.join(', '))+'</dd>').join('\n')}
if(typeof module!=='undefined')module.exports={profile,files,period,jobsHTML,skillsHTML,html};
