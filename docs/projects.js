// Edit the English profile here. Run node build.cjs to refresh static files.
const profile = {
  "name": "André Rugere",
  "role": "Senior Data Engineer",
  "location": "São José, Santa Catarina, Brazil",
  "utcOffset": "-03:00",
  "summary": "I’ve spent 8+ years working with data, from BI dashboards to cloud platform architecture. Today I lead the design of OpenVPN’s next data platform.",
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
      "brief": "I lead the design of the new data platform.",
      "summary": "I plan for growth in data volume and tune query performance. I manage ingestion, transformation and data governance, and automate infrastructure across development, staging and production. I also mentor new engineers and support BI and analytics teams.",
      "projects": [
        {
          "id": "data-platform",
          "title": "Data platform architecture",
          "paragraphs": [
            "The sources range from relational and NoSQL databases to REST APIs, cloud files and Google Analytics. I build and maintain the pipelines that bring these sources into the platform.",
            "I orchestrate workflows with Apache Airflow on Cloud Composer, transform the data with dbt and use OpenMetadata to catalog datasets and support governance."
          ],
          "stack": [
            "Cloud Composer",
            "Airflow",
            "dbt",
            "OpenMetadata"
          ]
        },
        {
          "id": "pipeline-reliability",
          "title": "Pipeline reliability and query costs",
          "paragraphs": [
            "I refactored legacy pipelines, improved monitoring and automated alerts. These changes reduced production failures.",
            "I also tune queries over large datasets in BigQuery and PostgreSQL to reduce execution time and cloud processing costs."
          ],
          "stack": [
            "BigQuery",
            "PostgreSQL",
            "SQL"
          ]
        },
        {
          "id": "infrastructure",
          "title": "Infrastructure as code and continuous delivery",
          "paragraphs": [
            "I manage infrastructure across development, staging and production with Terraform and Ansible.",
            "I implemented Git workflows in Bitbucket and CI/CD pipelines to automate testing and deployment of changes to the data infrastructure."
          ],
          "stack": [
            "Terraform",
            "Ansible",
            "Bitbucket",
            "CI/CD"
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
      lines.push('', '#### '+p.title, '', p.paragraphs.join('\n\n'), '', 'Technologies: '+p.stack.join(', '));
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
function jobMarkup(job){
  const n=job.projects.length;
  const count=n+' '+(n===1?'project':'projects');
  return `<details class="job" id="${html(job.id)}">
    <summary>
      <span class="folder">${icon('folder')}${icon('open-folder')}</span>
      <span class="company"><strong>${html(job.company)}</strong><span class="role-name">${html(job.role)}</span></span>
      <span class="brief">${html(job.brief)}</span>
      <span class="dates">${period(job)}</span>
      <span class="toggle"><span>${count}</span>${icon('plus')}${icon('minus')}</span>
    </summary>
    <div class="description">
      <div class="record">
        <section><h3>My role</h3><p>${html(job.summary)}</p></section>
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
          <div>${p.paragraphs.map(par=>'<p>'+html(par)+'</p>').join('')}</div>
          <aside><h5>Technologies</h5><p>${p.stack.map(escapeText).join(' · ')}</p>
          <button type="button" class="copy">${icon('chain')}<span aria-live="polite">Copy project link</span></button></aside>
        </div>
      </article>`).join('')}
    </div>
  </details>`;
}
function jobsHTML(){return profile.experience.map(jobMarkup).join('\n')}
function skillsHTML(){return Object.entries(profile.skills).map(([k,v])=>'<dt>'+html(k)+'</dt><dd>'+html(v.join(', '))+'</dd>').join('\n')}
if(typeof module!=='undefined')module.exports={profile,files,period,jobsHTML,skillsHTML,html};
