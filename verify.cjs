const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,'docs',name),'utf8');
const profile=JSON.parse(read('profile.json'));
const md=read('profile.md');
const site=read('index.html'), agent=read('agent/index.html');
const base='https://andrerugere.github.io/';
const checkLink=link=>{
  const u=new URL(link);
  assert.equal(u.origin+'/',base);
  const file=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;
  assert(fs.statSync(path.join(__dirname,'docs',file)).isFile(), link);
};
function schema(page,route,type) {
  const canonical=page.match(/<link rel="canonical" href="([^"]+)"/)[1];
  assert.equal(canonical,base+route);
  const data=JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
  assert.equal(data['@type'],type);
  assert.equal(data.url,canonical);
  assert.equal(data['@context'],'https://schema.org');
  for (const match of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const link=new URL(match[1],canonical);
    if(link.origin===new URL(canonical).origin)checkLink(link.href);
  }
  return data;
}
const personPage=schema(site,'','ProfilePage');
const mirror=schema(agent,'agent/','WebPage');
assert.deepEqual(mirror.about,personPage.mainEntity);
assert.equal(mirror.about['@type'],'Person');
assert.equal(mirror.about.name,profile.name);
assert.equal(mirror.about.jobTitle,profile.role);
assert.deepEqual(mirror.about.worksFor.map(org=>org.name),profile.experience.filter(j=>j.end===null).map(j=>j.company));
assert.equal(personPage.hasPart.length,profile.experience.flatMap(j=>j.projects).length);
assert(agent.includes('<pre') && agent.includes('## Experience'));
for(const job of profile.experience){
  assert(md.includes(job.summary));
  for(const project of job.projects){
    assert(md.includes(project.title));
    assert(site.includes('id="'+project.id+'"'));
    const article=personPage.hasPart.find(p=>p.url===base+'#'+project.id);
    assert.equal(article.headline,project.title);
    assert.equal(article.about.name,job.company);
    assert.deepEqual(article.keywords,project.stack);
    if(project.links){
      assert.deepEqual(article.citation,project.links.map(link=>link.url));
      for(const {label,url} of project.links){
        assert.equal(new URL(url).protocol,'https:');
        assert(site.includes('href="'+url+'"'));
        assert(md.includes('['+label+']('+url+')') && agent.includes(url));
      }
    }
    if(project.outcome){
      assert.equal(article.description,project.outcome);
      assert(md.includes(project.outcome) && agent.includes(project.outcome));
      assert(site.includes('<p>'+project.outcome+'</p>'));
    }
  }
}
const urls=[...read('llms.txt').matchAll(/\]\((https:[^)]+)\)/g)].map(m=>m[1]);
for(const url of urls)checkLink(url);
for(const route of ['','agent/','profile.md','profile.json','resume.pdf'])assert(urls.includes(base+route));
const robots=read('robots.txt');
assert(robots.includes('Sitemap: '+base+'sitemap.xml'));
assert(robots.includes('User-agent: *\nAllow: /'));
const locations=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.deepEqual(locations,[base,base+'agent/',base+'resume.pdf']);
locations.forEach(checkLink);
assert(fs.existsSync(path.join(__dirname,'docs','.nojekyll')));
console.log('OK: public URLs, canonical links, JSON-LD, exports, sitemap, robots.txt, llms.txt and GitHub Pages marker.');
