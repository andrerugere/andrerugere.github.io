// Edit the English profile here. Run node build.cjs to refresh static files.
const profile = {
  "name": "André Rugere",
  "role": "Senior Data Engineer",
  "location": "São José, Santa Catarina, Brazil",
  "utcOffset": "-03:00",
  "summary": "8+ years of experience designing cloud data platforms and building data products. Strong background in cloud infrastructure, data modeling, workflow orchestration, data quality, and governance.",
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
          "id": "hubspot-reverse-etl",
          "title": "HubSpot Reverse ETL",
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
        },
        {
          "id": "customer-value-prediction",
          "title": "Customer Value Prediction",
          "paragraphs": [
            "Worked with Google to build machine learning models that estimate future customer spending and predict which free users are likely to upgrade to a paid plan.",
            "Combined browsing and purchase history from Google Analytics in BigQuery. Trained a model in Vertex AI to rank visitors by expected spend, then checked those rankings against actual purchases.",
            "Built a separate model in BigQuery ML to predict upgrades based on how often and how recently free users engaged with the product."
          ],
          "outcome": "Purchase data confirmed that the model identified high-value visitors. The predictions could help Sales prioritize prospects, Customer Success decide when to reach out to free users, and Finance forecast revenue from potential upgrades.",
          "stack": [
            "Python",
            "Machine Learning",
            "BigQuery",
            "Vertex AI",
            "Google Analytics"
          ]
        },
        {
          "id": "data-platform-modernization",
          "title": "Data Platform Modernization",
          "paragraphs": [
            "Designed and built a serverless data platform on Google Cloud, migrating all legacy Perl pipelines from always-on VMs to ephemeral, containerized Go jobs on Cloud Run.",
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
          "id": "customer-health",
          "title": "Customer health and churn in Salesforce",
          "paragraphs": [
            "Customer Success needed a way to decide which accounts to review first. Health and churn signals were most useful alongside the account records the team already used in Salesforce.",
            "A reverse ETL workflow sends the results of the analysis back to Salesforce. Each account gets a priority for follow-up and an alert, so the team can move from a churn signal to the relevant customer record in the same tool."
          ],
          "outcome": "The first load assigned a priority and an alert to 3,407 accounts in Salesforce.",
          "stack": [
            "Salesforce",
            "Reverse ETL"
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
      "brief": "I built data pipelines and models for analytics.",
      "summary": "I worked with product, engineering and analytics teams to define their data needs. I built production pipelines in Databricks and modeled datasets for reporting, business analytics and data science.",
      "projects": [
        {
          "id": "spark-pipelines",
          "title": "Distributed processing in Databricks",
          "paragraphs": [
            "I built production pipelines for large datasets on QuintoAndar’s data platform. I used Airflow to orchestrate tasks and PySpark and Spark SQL to transform data in Databricks.",
            "The processed datasets fed business reports and analytics."
          ],
          "stack": [
            "Airflow",
            "PySpark",
            "Spark SQL",
            "Databricks"
          ]
        },
        {
          "id": "dimensional-models",
          "title": "Dimensional models for analytics and data science",
          "paragraphs": [
            "I used the teams’ requirements to design fact and dimension tables in star schemas. I curated the resulting data products for analysts and data scientists."
          ],
          "stack": [
            "Spark SQL",
            "Databricks"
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
      "brief": "I built BI products from data ingestion to dashboards.",
      "summary": "I built and maintained ETL workflows in Python and SQL, using Airflow on AWS for orchestration. I modeled the PostgreSQL data warehouse and connected it to Power BI to deliver interactive dashboards and automated reports to customers.",
      "projects": [
        {
          "id": "covidometro-florianopolis",
          "title": "Covidômetro de Florianópolis",
          "paragraphs": [
            "Built the ETL pipeline for Covidômetro, the public COVID-19 dashboard for Florianópolis, Brazil. The city’s health department supplied the data, which its epidemiological surveillance team verified.",
            "Used Apache Airflow to schedule and run data loads. Modeled the data in a cloud-hosted PostgreSQL warehouse and connected it to Power BI so residents could track case trends over time and explore an interactive map by neighborhood."
          ],
          "outcome": "Covidômetro served as an official source of COVID-19 data for Florianópolis. City health officials used its figures to brief the Municipal Health Council on the spread of the virus.",
          "stack": [
            "Apache Airflow",
            "PostgreSQL",
            "Power BI"
          ],
          "links": [
            {
              "label": "LinkedIn post",
              "url": "https://www.linkedin.com/posts/andrerugere_florian%C3%B3polis-agora-conta-com-um-dashboard-share-6670800030317740032-6vIn/"
            },
            {
              "label": "Municipal Health Council",
              "url": "https://cms.pmf.sc.gov.br/?p=covid"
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
      "projects": [
        {
          "id": "ev-demand",
          "title": "Forecasting demand for charging stations",
          "paragraphs": [
            "I analyzed charger usage patterns and built predictive models in Python. The forecasts were part of a platform for planning charging infrastructure and allocating resources."
          ],
          "stack": [
            "Python",
            "Machine learning"
          ]
        }
      ]
    },
    {
      "id": "neoway",
      "company": "Neoway Business Solutions",
      "role": "Business Intelligence Analyst",
      "start": "2019-08",
      "end": "2020-03",
      "brief": "I built BI tools for businesses and public agencies.",
      "summary": "I worked with clients including Raízen, Petrobras, PGE-SP and PagSeguro. I integrated databases, APIs and spreadsheets in QlikView, built dimensional models and optimized queries on large datasets.",
      "projects": [
        {
          "id": "qlikview",
          "title": "Source integration and modeling in QlikView",
          "paragraphs": [
            "The source data came from databases, APIs and spreadsheets. I built ETL pipelines in QlikView to integrate them.",
            "I designed multidimensional star schemas and tuned queries across large analytical datasets."
          ],
          "stack": [
            "QlikView",
            "ETL"
          ]
        }
      ]
    },
    {
      "id": "softplan",
      "company": "Softplan Planejamento e Sistemas",
      "role": "Business Intelligence Analyst · Project Assistant",
      "start": "2017-09",
      "end": "2019-08",
      "brief": "I moved from project support to leading BI projects.",
      "summary": "I started as a project assistant, tracking team metrics and planning sprints. In September 2018, I became a BI analyst. I led the development of data marts and executive dashboards and trained business teams to run their own analyses.",
      "projects": [
        {
          "id": "data-marts",
          "title": "Data marts and executive dashboards",
          "paragraphs": [
            "I led BI projects from designing star-schema data marts to building executive dashboards. I used Pentaho Data Integration and SQL Server to integrate the source systems.",
            "I trained business teams to use the BI tools and run their own analyses."
          ],
          "stack": [
            "Pentaho Data Integration",
            "SQL Server"
          ]
        }
      ]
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
    "Data engineering": [
      "Apache Airflow",
      "Spark",
      "dbt",
      "Databricks",
      "Kafka",
      "Trino",
      "OpenMetadata"
    ],
    "Storage": [
      "BigQuery",
      "PostgreSQL",
      "MongoDB",
      "Amazon S3",
      "Google Cloud Storage"
    ],
    "Cloud & DevOps": [
      "GCP",
      "AWS",
      "Terraform",
      "Ansible",
      "Git",
      "CI/CD"
    ],
    "BI & visualization": [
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
      lines.push('', '#### '+p.title, '', p.paragraphs.join('\n\n'), '');
      if(p.outcome)lines.push('**Outcome**', '', p.outcome, '');
      lines.push('Technologies: '+p.stack.join(', '));
      if(p.links)lines.push('',...p.links.map(link=>'- ['+link.label+']('+link.url+')'));
    }
  }
  lines.push('', '## Technical skills', '');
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
    ['pulse', 'Website and product activity'], ['host', 'Behavioral data in BigQuery'],
    ['branch', 'Predicted spend', 'Upgrade likelihood']
  ],
  'covidometro-florianopolis': [
    ['pulse', 'Verified health data'], ['branch', 'Scheduled ETL in Airflow'],
    ['host', 'PostgreSQL data warehouse'], ['event', 'Public Power BI dashboard']
  ],
  'customer-health': [
    ['pulse', 'Account health'], ['priority', 'Churn risk priority'], ['bell', 'Salesforce alert']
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
  return `<figure class="flow"><figcaption>Workflow</figcaption>
    <ol role="list">${stages.map(([symbol,...labels])=>`<li>${icon(symbol)}
      ${labels.length===1?html(labels[0]):`<span class="destinations">${labels.map(label=>'<span>'+html(label)+'</span>').join('')}</span>`}
    </li>`).join('')}</ol>
  </figure>`;
}
// Optional short copy for collapsed entries in narrow columns.
const compactBrief = {
  openvpn: 'Leading the modernization of OpenVPN’s data platform.'
};
function jobMarkup(job){
  const short = compactBrief[job.id];
  const brief = short
    ? '<span class="brief-full">'+html(job.brief)+'</span><span class="brief-short">'+html(short)+'</span>'
    : html(job.brief);
  const n=job.projects.length;
  const count=n+' '+(n===1?'project':'projects');
  return `<details class="job" id="${html(job.id)}">
    <summary>
      <span class="folder">${icon('folder')}${icon('open-folder')}</span>
      <span class="company"><strong>${html(job.company)}</strong><span class="role-name">${html(job.role)}</span></span>
      <span class="brief">${brief}</span>
      <span class="dates">${period(job)}</span>
      <span class="toggle"><span>${count}</span>${icon('plus')}${icon('minus')}</span>
    </summary>
    <div class="description">
      <div class="record">
        <section><h3>${job.id==='openvpn'?'Responsibilities':'My role'}</h3>${job.summary.split('\n\n').map(par=>'<p>'+html(par)+'</p>').join('')}</section>
        <section class="directory">
          <h3>Projects</h3>
          <ul>${job.projects.map(p=>`<li><button type="button" class="file" aria-expanded="false" aria-controls="${html(p.id)}">${icon('file')}<span>${html(p.title)}</span>${icon('plus')}${icon('minus')}</button></li>`).join('')}</ul>
        </section>
      </div>
      ${job.projects.map(p=>`<article id="${html(p.id)}" class="project" tabindex="-1" aria-labelledby="title-${html(p.id)}" hidden>
        <div class="file-title">${icon('file')}<h4 id="title-${html(p.id)}">${html(p.title)}</h4>
          <button type="button" class="close" aria-label="Close project">${icon('close')}</button>
        </div>
        <div class="sheet">
          <div>${p.paragraphs.map(par=>'<p>'+html(par)+'</p>').join('')}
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
