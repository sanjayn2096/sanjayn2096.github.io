// Stands in for the Odysseus server. Everything here is made up and stays in the browser:
// nothing is requested from or sent to a server.
(() => {
  const day = n => { const d = new Date(); d.setDate(d.getDate() - n); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const SKILLS = ['Python', 'Java', 'TypeScript', 'React', 'AWS', 'Docker', 'PostgreSQL', 'REST', 'GraphQL', 'LangGraph', 'RAG', 'Kotlin', 'Testing', 'CI/CD'];
  const profile = {
    headline: 'Alex Morgan, software engineer building backend services and AI (sample)', years_experience: 7,
    summary: 'Sample resume for this demo. Alex builds backend services and AI features, and enjoys turning slow internal processes into simple products.',
    skills: SKILLS, preferred_locations: ['Remote', 'New York'], salary_expectation: 160000,
    past_roles: ['Senior Software Engineer, Tailspin Toys', 'Software Engineer, Adventure Works', 'Junior Developer, Wingtip'],
    education: ['B.S. Computer Science, Sample State University']
  };
  const daily = 'Backend or AI engineer, remote or New York';

  // id, title, company, location, score, salary from, salary to, days since posted, skills, words it answers to
  const JOBS = [
    ['j1', 'Senior Backend Engineer', 'Northwind', 'New York, NY', .92, 170, 205, 0, 'Python AWS REST PostgreSQL Kafka', 'backend server api platform software engineer developer python'],
    ['j2', 'AI Platform Engineer', 'Contoso', 'Remote', .88, 180, 220, 1, 'Python LangGraph RAG Docker Kubernetes', 'ai ml llm agent machine learning platform software engineer developer python'],
    ['j3', 'Backend Engineer, Payments', 'Fourth Coffee', 'Remote', .85, 160, 190, 2, 'Java PostgreSQL REST Testing', 'backend server api payments software engineer developer java'],
    ['j4', 'Full Stack Engineer', 'Fabrikam', 'Austin, TX', .83, 155, 190, 1, 'TypeScript React GraphQL AWS', 'full stack fullstack frontend backend web software engineer developer react typescript'],
    ['j5', 'Machine Learning Engineer', 'Litware', 'Chicago, IL', .81, 165, 200, 3, 'Python RAG Docker PyTorch', 'ai ml machine learning data software engineer developer python'],
    ['j6', 'Android Engineer', 'Proseware', 'Remote', .78, 150, 185, 2, 'Kotlin REST Testing|Jetpack Compose', 'android mobile app kotlin software engineer developer'],
    ['j7', 'Frontend Engineer', 'Lucerne Publishing', 'Boston, MA', .74, 145, 175, 4, 'TypeScript React GraphQL|Accessibility', 'frontend front end web ui software engineer developer react typescript'],
    ['j8', 'Data Engineer', 'Trey Research', 'Denver, CO', .71, 150, 180, 5, 'Python AWS PostgreSQL Spark', 'data pipeline analytics engineer python'],
    ['j9', 'Data Analyst', 'Wide World Importers', 'New York, NY (hybrid)', .62, 95, 125, 2, 'Python PostgreSQL Tableau', 'data analyst analytics reporting hybrid'],
    ['j10', 'Product Manager, AI', 'Alpine Ski House', 'New York, NY', .55, 150, 185, 3, 'RAG|Roadmaps|User research', 'product manager management ai'],
    ['j11', 'Product Designer', 'Bellows College', 'Remote', .47, 120, 150, 6, 'React|Figma|User research', 'design designer ux ui product'],
    ['j12', 'Site Reliability Engineer', 'Woodgrove', 'Atlanta, GA', .69, 155, 190, 4, 'AWS Docker CI/CD Terraform', 'devops sre reliability cloud infrastructure platform engineer']
  ].map(([id, title, company, location, score, min, max, age, skills, words]) => {
    const all = skills.includes('|') ? skills.split('|').flatMap((s, i) => i ? [s] : s.split(' ')) : skills.split(' ');
    const matched = all.filter(s => SKILLS.includes(s));
    return {
      words, score, matched_skills: matched, missing_skills: all.filter(s => !matched.includes(s)),
      rationale: `Strongest signal: ${score > .7 ? 'skill overlap' : 'seniority fit'} (0.9). Weakest: salary fit (0.5).`,
      cover_letter: `Dear ${company} team,\n\nI'm applying for the ${title} role. Over seven years I've built products that people rely on every day, most recently at Tailspin Toys, where I led a project that cut customer setup from months to weeks.\n\nYour focus on ${matched.slice(0, 2).join(' and ') || 'good products'} matches the work I enjoy most. I'd welcome the chance to talk about how I could help.\n\nBest,\nAlex Morgan`,
      job: { id, title, company, location, url: null, posted_at: day(age), skills: all, salary: { minimum: min * 1000, maximum: max * 1000, currency: 'USD' } }
    };
  });

  const tips = r => [
    { kind: 'reword', section: 'experience', original: 'Worked on internal tools', suggested: 'Built an onboarding platform that cut customer setup from months to weeks', reason: `${r.job.company} asks for clear results, and this one is easy to picture.` },
    { kind: 'surface', section: 'skills', original: null, suggested: `Move ${r.matched_skills.slice(0, 2).join(' and ') || 'your closest skills'} to the top of your skills list`, reason: 'These are the first things the job description asks for.' }
  ];
  const people = [['Maya Chen', 'Engineering Manager'], ['Sam Ortiz', 'Technical Recruiter']];
  const contacts = r => people.map(([name, title], i) => ({
    name, title: `${title}, ${r.job.company}`, email: `${name.split(' ')[0].toLowerCase()}@example.com`, linkedin_url: null,
    outreach_subject: i ? `Application for ${r.job.title}` : `Your ${r.job.title} role`,
    outreach_body: i
      ? `Hi ${name.split(' ')[0]},\n\nI'd love to be considered for the ${r.job.title} role at ${r.job.company}. My background is a close match. Could we talk this week?\n\nThanks,\nAlex`
      : `Hi ${name.split(' ')[0]},\n\nI saw the ${r.job.title} role on your team. I've spent seven years on similar work and would enjoy hearing what you're building next.\n\nBest,\nAlex`
  }));
  const digest = (run_id, age, ids, summary) => ({
    run_id, date: day(age), query: daily, summary,
    jobs: ids.map(id => JOBS.find(r => r.job.id === id)).map((r, i) => ({
      ...r.job, score: r.score, rationale: r.rationale, matched_skills: r.matched_skills, missing_skills: r.missing_skills,
      cover_letter: r.cover_letter, resume_tweaks: i < 3 ? tips(r) : [], contacts: i < 3 ? contacts(r) : []
    }))
  });
  const runs = [
    digest('today', 0, ['j1', 'j2', 'j3', 'j5'], 'Four strong sample matches today. Northwind is the closest fit, and it was posted this morning.'),
    digest('yesterday', 1, ['j2', 'j4', 'j5'], 'Three sample matches, led by an AI platform role at Contoso.'),
    digest('two-days-ago', 2, ['j3', 'j12', 'j8'], 'Three sample matches, with a remote payments role at the top.')
  ];
  const extra = digest('new', 0, ['j2', 'j1', 'j4', 'j3', 'j6'], 'A fresh sample digest with five matches.');

  function search(query) {
    const q = query.toLowerCase();
    const asked = q.match(/[a-z]+/g) || [];
    const skip = ['engineer', 'developer', 'software', 'senior', 'junior', 'staff', 'remote', 'or', 'and', 'in', 'new', 'york', 'hybrid', 'k', 'the', 'a', 'jobs', 'job', 'for', 'end'];
    const topic = asked.filter(w => !skip.includes(w));
    const role = JOBS.filter(r => topic.some(w => r.words.split(' ').includes(w)) || (!topic.length && asked.some(w => r.words.split(' ').includes(w))));
    const floor = Number((q.match(/(\d{2,3})\s*k/) || [])[1] || 0) * 1000;
    const place = r => !/remote/.test(q) || /remote/i.test(r.job.location) || (/new york/.test(q) && /new york/i.test(r.job.location));
    const pay = r => !floor || r.job.salary.maximum >= floor;
    let found = role.filter(r => place(r) && pay(r)), note = '';
    if (role.length && found.length < 2) { found = role.filter(pay); note = ' Few sample jobs fit every detail, so the location was relaxed.'; }
    if (role.length && !found.length) { found = role; note = ' No sample jobs reach that salary, so it was relaxed.'; }
    if (!found.length) { found = JOBS.slice(0, 5); note = ' None of the sample jobs match those words, so here are some others to explore.'; }
    return {
      results: [...found].sort((a, b) => b.score - a.score).map(({ words, ...r }) => r), warnings: [],
      summary: `This demo looks through ${JOBS.length} made-up jobs. The real app searches live job boards.${note}`
    };
  }

  const fail = (status, text) => Object.assign(new Error(text), { status });

  window.odysseusDemo = async (path, options = {}) => {
    const body = typeof options.body === 'string' ? JSON.parse(options.body) : null;
    if (path === '/status') {
      const next = new Date(); next.setHours(8, 0, 0, 0); if (next < new Date()) next.setDate(next.getDate() + 1);
      return { has_resume: true, daily_query: daily, next_run_utc: next.toISOString(), email_enabled: false, profile };
    }
    if (path === '/runs') return runs.map(r => ({ run_id: r.run_id, date: r.date, query: r.query, job_count: r.jobs.length, top_job: `${r.jobs[0].title} @ ${r.jobs[0].company}` }));
    if (path.startsWith('/runs/')) {
      const run = [...runs, extra].find(r => r.run_id === decodeURIComponent(path.slice(6)));
      if (!run) throw fail(404, 'Digest not found');
      return run;
    }
    if (path === '/search') { await wait(1400); return search(body.query); }
    if (path === '/analyze') { await wait(1200); return Object.fromEntries(body.jobs.map(j => [j.id, tips(JOBS.find(r => r.job.id === j.id))])); }
    if (path === '/admin/trigger-daily') { await wait(2000); if (!runs.includes(extra)) runs.unshift(extra); return { status: 'ok', run_id: 'new' }; }
    if (path.startsWith('/approve/')) { await wait(500); return { status: 'ok' }; }
    if (path === '/resume') throw fail(400, 'This demo uses a sample resume, so uploads are turned off. Your file was not read or sent.');
    throw fail(404, 'Not part of this demo.');
  };
})();
