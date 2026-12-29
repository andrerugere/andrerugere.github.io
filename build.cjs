// Build the public GitHub Pages folder and an independent, offline HTML preview.
const fs = require('node:fs');
const path = require('node:path');
const { profile, files, jobsHTML, skillsHTML, html } = require('./docs/projects.js');
const base = new URL('https://andrerugere.github.io/');
const url = (file='') => new URL(file,base).href;
const dir = path.join(__dirname,'docs');
const read = f => fs.readFileSync(path.join(dir,f),'utf8');
function save(f,data) {
  const p=path.join(dir,f);
  fs.mkdirSync(path.dirname(p),{recursive:true});
  fs.writeFileSync(p,data);
}
const template=fs.readFileSync(path.join(__dirname,'template.html'),'utf8');
const ids=new Set([...template.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]));
for(const job of profile.experience){
  for(const {id} of [job,...job.projects]){
    if(!/^[a-z0-9][a-z0-9-]*$/.test(id)||ids.has(id))throw Error('Invalid or duplicate id '+id);
    ids.add(id);
  }
}
const name=profile.name+' — '+profile.role;
const person={
  '@type':'Person', '@id':url('#person'),name:profile.name,jobTitle:profile.role,
  url:url(),sameAs:[profile.contact.linkedin],description:profile.summary,
  homeLocation:{'@type':'Place',name:profile.location},
  worksFor:profile.experience.filter(job=>job.end===null).map(job=>({'@type':'Organization',name:job.company})),
  knowsAbout:[...new Set(Object.values(profile.skills).flat())]
};
const page={
  '@context':'https://schema.org','@type':'ProfilePage','@id':url('#profile'),
  url:url(),name,inLanguage:'en',mainEntity:person,
  hasPart:profile.experience.flatMap(job=>job.projects.map(p=>({
    '@type':'Article','@id':url('#'+p.id),url:url('#'+p.id),headline:p.title,
    inLanguage:'en',author:{'@id':person['@id']},about:{'@type':'Organization',name:job.company},
    ...(p.outcome?{description:p.outcome}:{}),keywords:p.stack,
    ...(p.links?{citation:p.links.map(link=>link.url)}:{})
  })))
};
const agentPage={
  '@context':'https://schema.org','@type':'WebPage','@id':url('agent/#page'),
  url:url('agent/'),name:'Agent view — '+profile.name,inLanguage:'en',about:person,
  mainEntity:{'@type':'CreativeWork',name:profile.name+' — professional profile',
    encoding:[['md','text/markdown'],['json','application/json']].map(([ext,type])=>({
      '@type':'MediaObject',contentUrl:url('profile.'+ext),encodingFormat:type
    }))}
};
const metadata=object=>'<link rel="canonical" href="'+html(object.url)+'">\n  <script type="application/ld+json">'+
  JSON.stringify(object,null,2).replaceAll('<','\\u003c')+'</script>';
const utc='UTC'+profile.utcOffset.replace(/:00$/, '').replace(/^([+-])0/, '$1').replace('-', '−');
const rendered=template
 .replace('<!--utc-->',()=>html(utc))
 .replace(/<!--jobs-->[\s\S]*?<!--\/jobs-->/,()=>'<!--jobs-->'+jobsHTML()+'<!--/jobs-->')
 .replace('<dl></dl>',()=>'<dl>'+skillsHTML()+'</dl>')
 .replace(/<title>.*?<\/title>/,()=>'<title>'+html(name)+'</title>')
 .replace(/<h1>[^<]*<\/h1>/,()=>'<h1>'+html(profile.name)+'</h1>')
 .replace(/<p class="bio">[^<]*<\/p>/,()=>'<p class="bio">'+html(profile.summary)+'</p>')
 .replace(/<p class="role">[^<]*<\/p>/,()=>'<p class="role">'+html(profile.role)+'</p>')
 .replace(/href="mailto:[^"]+">[^<]+/,()=>'href="mailto:'+html(profile.contact.email)+'">'+html(profile.contact.email)+' ')
 .replace(/href="https:\/\/linkedin.com\/in\/[^"]*"/g,()=>'href="'+html(profile.contact.linkedin)+'"')
 .replace('André Rugere’s full profile',()=>html(profile.name)+'’s full profile');
const index=rendered.replace('<!--metadata-->',()=>metadata(page));
// Add analytics only to the public pages. The offline preview uses index directly.
const analytics=`<!-- Cloudflare Web Analytics -->
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "39141d2037cf4b529a099fc94b3c67b9"}'></script>
<!-- End Cloudflare Web Analytics -->`;
const withAnalytics=page=>page.replace('</body>',analytics+'\n</body>');
save('index.html',withAnalytics(index));
for(const [extension,content] of Object.entries(files))save('profile.'+extension,content);
save('.nojekyll','');

// A separate static document ensures a single GET returns the profile without JS.
// Share the existing controls, theme and styles with the standalone agent view.
const agent=rendered
 .replace('<html lang="en"', '<html class="agent-mode" lang="en"')
 .replace(/<title>.*?<\/title>/,()=>'<title>'+html(agentPage.name)+'</title>')
 .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="Read or download André Rugere’s experience, projects and skills in Markdown or JSON.">')
 .replace(/<noscript>.*?<\/noscript>/,'<noscript><style>#theme,.toolbar{display:none}#agent pre{overflow:visible;max-height:none}</style></noscript>')
 .replace(/<nav>[\s\S]*?<\/nav>/,'')
 .replace(/<a class="switch-view".*?<\/a>/,'')
 .replace(/<button id="otter".*?<\/button>/,'')
 .replace(/<main id="portfolio">[\s\S]*?<\/main>/,'')
 .replace('<main id="agent" class="wrap" tabindex="-1" hidden>','<main id="agent" class="wrap" tabindex="-1">')
 .replace(/<script src="(profile|otter|quips)\.js"><\/script>/g,'')
 .replace('href="#about" class="skip"','href="#agent" class="skip"')
 .replaceAll('href="#about"','href="../"')
 .replace(/(href|src)="(styles\.css|profile\.(?:json|md)|projects\.js|theme\.js|agent\.js|llms\.txt|sitemap\.xml)"/g,'$1="../$2"')
 .replace('<!--metadata-->',()=>metadata(agentPage))
 .replace('<div class="toolbar">','<noscript><p class="raw-links"><a href="../profile.md">Markdown</a><a href="../profile.json">JSON</a></p></noscript>\n    <div class="toolbar">')
 .replace('<code></code>',()=>'<code>'+html(files.md)+'</code>');
save('agent/index.html',withAnalytics(agent));

save('llms.txt',[
  '# '+name,'',
  '> English-language portfolio of '+profile.name+'. '+profile.summary,'',
  'The Markdown and JSON files cover the same roles, projects and technologies. Each project belongs to its employer. Dates in JSON use YYYY-MM. A null end date indicates a current role.','',
  '## Profile','',
  '- [Markdown profile]('+url('profile.md')+'): Complete readable text, including project descriptions and skills.',
  '- [JSON profile]('+url('profile.json')+'): Structured employers, roles, dates, projects and technology stacks.','',
  '## Optional','',
  '- [Portfolio]('+url()+'): Interactive work history and contact details.',
  '- [Agent view]('+url('agent/')+'): Preview, copy or download either format.',
  '- [Résumé]('+url('resume.pdf')+'): English PDF with education and certifications.',''
].join('\n'));
save('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+url('sitemap.xml')+'\n');
save('sitemap.xml',[
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...['','agent/','resume.pdf'].map(f=>'  <url><loc>'+html(url(f))+'</loc></url>'),
  '</urlset>',''
].join('\n'));

// Keep the single-file preview portable. Its agent switch still works offline.
const embed=(filename,type)=>'data:'+type+';base64,'+fs.readFileSync(path.join(dir,filename)).toString('base64');
const css=read('styles.css').replace(/url\((assets\/[^)]+)\)/g,(_,file)=>'url('+embed(file,'font/woff2')+')');
const standalone=index
 .replace(/  <link rel="(?:alternate|sitemap|help)".+\n/g,'')
 .replace('class="switch-view" href="agent/"','class="switch-view" href="#agent"')
 .replace('<noscript><style>.directory','<noscript><style>.switch-view,.directory')
 .replace('<link rel="stylesheet" href="styles.css">',()=>'<style>'+css+'</style>')
 .replace(/<script src="([\w.]+)"><\/script>/g,(_,file)=>'<script>'+read(file).replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace('href="resume.pdf"','href="'+embed('resume.pdf','application/pdf')+'"')
 .replace(/href="profile\.(md|json)"/g,(_,ext)=>'download="profile.'+ext+'" href="'+embed('profile.'+ext,ext==='md'?'text/markdown':'application/json')+'"')
 .replace('download="profile.md" download="profile.md"','download="profile.md"')
 .replace('</html>',()=>'<!-- Embedded font licenses\n'+['Jersey10','JetBrainsMono'].map(f=>read('assets/'+f+'-LICENSE.txt').replace(/--/g,'—')).join('\n')+' -->\n</html>');
fs.writeFileSync(path.join(__dirname,'Andre-Rugere.html'),standalone);
