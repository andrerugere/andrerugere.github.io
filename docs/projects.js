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
      "summary": "Designing and operating the data platform, from ingestion and warehouse modeling to query tuning and data governance. Automating infrastructure with Terraform and Ansible, maintaining the OpenMetadata catalog, and mentoring engineers.\n\nPartnering with Customer Success, Marketing, Product, and BI to turn warehouse data into account alerts, campaign feedback, and product adoption metrics.",
      "projects": [
        {
          "id": "data-platform",
          "title": "Faster daily runs with Airflow and dbt",
          "paragraphs": [
            "The main daily workflow took 9 hours and 38 minutes to refresh OpenVPN’s reporting data. The goal was to shorten the full run, from ingestion to the last warehouse transformation.",
            "The work combined refactoring legacy pipelines with tuning queries over large datasets. Apache Airflow on Cloud Composer coordinates ingestion from databases, REST APIs, and cloud files. dbt transforms those inputs into warehouse models for reporting."
          ],
          "outcome": "Runtime dropped to about 2 hours, roughly 79% less time per run. The measurement predates the December 18 stability change.",
          "stack": [
            "Apache Airflow",
            "Cloud Composer",
            "dbt"
          ]
        },
        {
          "id": "pipeline-reliability",
          "title": "Incident tracking with First Responder AI",
          "paragraphs": [
            "Monitoring surfaced production issues through alerts. Engineers also needed a ticket for each incident so they could track the investigation and record how the issue was resolved.",
            "The First Responder AI agent connects alerting to incident tracking. When an alert requires follow-up, the agent opens a ticket for engineering review, removing the manual step between detection and investigation."
          ],
          "outcome": "The agent opened 44 incident tickets during the reporting period that began on October 23.",
          "stack": [
            "First Responder AI agent",
            "Automated alerting"
          ]
        },
        {
          "id": "infrastructure",
          "title": "Migrating production from SVN to Git",
          "paragraphs": [
            "The move from Subversion to Git had two constraints. Engineers needed to trace production changes back to earlier commits, and hosts that depended on SVN needed to switch to Git.",
            "The repository migration preserved the revision history in Git. The production rollout switched hosts to the new workflow. Bitbucket and CI/CD pipelines support automated testing and deployment of infrastructure changes."
          ],
          "outcome": "The migration preserved 5,619 commits and moved 21 production hosts to Git.",
          "stack": [
            "Subversion",
            "Git",
            "Bitbucket",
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
        },
        {
          "id": "conversion-feedback",
          "title": "Conversion feedback for ad campaigns",
          "paragraphs": [
            "Marketing needed to feed conversions recorded in business systems back to the ad platforms that ran the campaigns. A successful export alone could not tell the team how many events each platform received.",
            "The reverse ETL workflow sends conversion events to Google Ads and Microsoft Advertising. The two platforms report different statuses, so the results track Google confirmations and Microsoft acceptances separately."
          ],
          "outcome": "In September, Google confirmed 1,221 conversions and Microsoft accepted 436.",
          "stack": [
            "Google Ads",
            "Microsoft Advertising",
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
          "id": "warehouse-bi",
          "title": "Data warehouse and automated reporting",
          "paragraphs": [
            "I implemented ETL jobs in Python and SQL and orchestrated them using Airflow on AWS. I built the warehouse’s dimensional model in PostgreSQL.",
            "I connected Power BI to the warehouse and created interactive dashboards and automated reports for customers."
          ],
          "stack": [
            "AWS",
            "Airflow",
            "Python",
            "PostgreSQL",
            "Power BI"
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
    ['alert', 'Monitoring alert'], ['bot', 'First Responder'], ['ticket', 'Incident ticket']
  ],
  infrastructure: [
    ['archive', 'SVN history'], ['branch', 'Git in Bitbucket'], ['host', 'Production hosts']
  ],
  'customer-health': [
    ['pulse', 'Account health'], ['priority', 'Churn risk priority'], ['bell', 'Salesforce alert']
  ],
  'conversion-feedback': [
    ['event', 'Conversion events'], ['send', 'Reverse ETL'], ['ads', 'Google Ads', 'Microsoft Ads']
  ]
};
function diagram(id){
  if(id==='data-platform'){
    const times=[['Original',578,'9h 38m'],['Optimized',120,'≈ 2h']];
    return `<figure class="runtime"><figcaption>Daily runtime</figcaption>
      ${times.map(([label,minutes,value])=>`<div>${label}<b>${value}</b></div>
        <span aria-hidden="true" style="width:${100*minutes/times[0][1]}%"></span>`).join('')}
    </figure>`;
  }
  const stages=workflows[id];
  if(!stages)return '';
  return `<figure class="flow"><figcaption>${id==='infrastructure'?'Migration path':'Workflow'}</figcaption>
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
            ${p.outcome?'<h5 class="outcome">Outcome</h5><p>'+html(p.outcome)+'</p>':''}</div>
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
