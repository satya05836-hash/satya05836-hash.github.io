const TERMINAL_RESPONSES = {
  whoami: [
    'satya@azure-devsecops:~$ whoami --verbose',
    'Name          : Satya Prakash',
    'Role          : DevSecOps Engineer @ Ericsson, Noida (Feb 2023 - Aug 2026)',
    'Prior Cloud   : Cloud Engineer @ Huawei GSC Bangalore (Jun 2020 - Jan 2023)',
    'Network Base  : Huawei PMO / Olwen Tech / Nutek India (Dec 2014 - Jul 2019)',
    'Core Stack    : Azure · Terraform IaC · EPAC · Azure DevOps · GitHub Actions',
    'Security Mode : Zero-Public-Exposure (Private Endpoints + Entra ID + PIM + RBAC)',
  ].join('\n'),

  'epac --plan': [
    'satya@azure-devsecops:~$ epac-plan --mg-root prod --check-drift',
    '[1/4] Reading EPAC definitions, initiatives & exemptions........ OK',
    '[2/4] Comparing desired state across Management Groups.......... 0 DRIFT',
    '[3/4] Validating Azure Policy enforcement via Azure DevOps PR... APPROVED',
    '[4/4] Auditing Private Endpoint compliance (SQL/KV/ACR/Blob).... 100% ENFORCED',
  ].join('\n'),

  'terraform --state': [
    'satya@azure-devsecops:~$ terraform workspace list && terraform plan -detailed-exitcode',
    '  default',
    '  dev',
    '  stage',
    '* prod',
    'Remote State  : azurerm backend (Storage Account + Private Endpoint + Lock)',
    'Modules       : hub-spoke-vnet · nsg · key-vault · acr · az-sql · asr-backup',
    'Plan Result   : No changes. Infrastructure is up-to-date (Exit Code 0).',
  ].join('\n'),

  'secops --gates': [
    'satya@azure-devsecops:~$ secops-audit --pipeline azure-release.yml',
    '▸ GitLeaks / TruffleHog   : 0 exposed secrets in commit history',
    '▸ SonarQube / Checkmarx   : SAST Quality Gate PASSED',
    '▸ Identity & Access       : Entra ID + MFA + PIM + Least-Privilege RBAC',
    '▸ PaaS Network Exposure   : Public Network Access DISABLED (Private DNS active)',
  ].join('\n'),

  'dr --failover': [
    'satya@azure-devsecops:~$ az-dr-verify --vault prod-rsv --rto-check',
    '▸ Azure Site Recovery     : Replication Healthy (RPO/RPO SLA Verified)',
    '▸ Azure Backup Policies   : Automated via Terraform across critical VMs',
    '▸ Global Edge Routing     : Azure Front Door + Traffic Manager failover ready',
    '▸ Observability Stack     : Prometheus · Grafana · Azure Monitor · Log Analytics',
  ].join('\n'),

  contact: [
    'satya@azure-devsecops:~$ cat contact.json',
    '{',
    '  "email":    "satya05836@gmail.com",',
    '  "phone":    "+91 9758092102",',
    '  "linkedin": "https://www.linkedin.com/in/satya-prakash-saxena",',
    '  "github":   "https://github.com/satya05836-hash",',
    '  "location": "Noida, India"',
    '}',
  ].join('\n'),

  help: [
    'Available commands:',
    '  whoami             Show Satya Prakash profile & career summary',
    '  epac --plan        Simulate Enterprise Azure Policy as Code drift check',
    '  terraform --state  Inspect modular Terraform workspace & remote state',
    '  secops --gates     Inspect SonarQube, Checkmarx, GitLeaks & TruffleHog gates',
    '  dr --failover      Verify ASR, Azure Backup & Traffic Manager DR status',
    '  contact            Print email, phone, LinkedIn & GitHub links',
  ].join('\n'),
};

const TOPOLOGY_NODES = {
  epac: {
    tag: 'GOVERNANCE // ENTERPRISE POLICY AS CODE',
    title: 'EPAC + Management Groups',
    points: [
      'Automated custom policy definitions, initiatives, assignments, and exemptions via PowerShell & Azure DevOps CI/CD.',
      'Enforced multi-environment guardrails across Management Groups with PR-based peer review.',
      'Eliminated configuration drift across enterprise Azure subscriptions.',
    ],
    code: 'Build-DeploymentPlans -PacEnvironmentSelector "prod" -OutputFolder "./plans"\n# Automated PR review -> Policy deployment -> 0 configuration drift',
  },
  identity: {
    tag: 'IDENTITY // ZERO-TRUST ACCESS',
    title: 'Entra ID · MFA · PIM · RBAC',
    points: [
      'Configured Privileged Identity Management (PIM) and MFA across administrative boundaries.',
      'Engineered custom and built-in RBAC roles (Contributor, Reader, Owner) aligned to least-privilege principles.',
      'Managed secrets and certificates centrally inside Private-Endpoint-backed Azure Key Vault.',
    ],
    code: 'resource "azurerm_role_assignment" "least_privilege" {\n  scope                = azurerm_resource_group.spoke.id\n  role_definition_name = "Reader"\n  principal_id         = var.workload_identity_id\n}',
  },
  terraform: {
    tag: 'IAC // MODULAR AUTOMATION',
    title: 'Modular Terraform & Remote State',
    points: [
      'Built reusable parent/child Terraform modules with workspaces and remote state locking.',
      'Automated Landing Zone provisioning and hybrid cloud builds alongside Ansible.',
      'Significantly cut manual setup time while enforcing repeatable, drift-free deployments.',
    ],
    code: 'terraform {\n  backend "azurerm" {\n    resource_group_name  = "rg-tfstate-prod"\n    storage_account_name = "sttfstateprod01"\n    container_name       = "tfstate"\n    key                  = "landing-zone.tfstate"\n  }\n}',
  },
  edge: {
    tag: 'NETWORK EDGE // HIGH AVAILABILITY',
    title: 'Front Door · Traffic Manager · App Gateway · LB',
    points: [
      'Architected global and regional ingress routing via Azure Front Door, Traffic Manager, Application Gateway, and Load Balancer.',
      'Combined global failover policies with DR strategies to meet strict RTO/RPO continuity targets.',
    ],
    code: '# Multi-region ingress & failover chain\nClient -> Azure Front Door -> Traffic Manager -> App Gateway (WAF/TLS) -> Private Spoke',
  },
  bastion: {
    tag: 'HUB SECURITY // MICRO-SEGMENTATION',
    title: 'Azure Bastion · VPN Gateway · NSG · Private DNS',
    points: [
      'Eliminated exposed RDP/SSH ports using Azure Bastion and encrypted VPN Gateway tunnels.',
      'Enforced Hub-Spoke VNet peering, granular NSG rules, and centralized Private DNS resolution.',
    ],
    code: 'VNet Hub (Bastion + VPN GW + Private DNS)\n  └── VNet Peering ──▶ Spoke Workloads (Zero Public IPs)',
  },
  'private-paas': {
    tag: 'ZERO PUBLIC EXPOSURE // DATA & PAAS',
    title: 'Azure SQL · Key Vault · ACR · Storage Accounts',
    points: [
      'Secured all PaaS and data services entirely via Private Endpoints with public network access disabled.',
      'Integrated Private DNS zones so AKS, VMs, and pipelines resolve PaaS services strictly over private backbone.',
    ],
    code: 'public_network_access_enabled = false\n# Bound exclusively to azurerm_private_endpoint + Private DNS Zone',
  },
  dr: {
    tag: 'BUSINESS CONTINUITY // DISASTER RECOVERY',
    title: 'Azure Site Recovery & Azure Backup',
    points: [
      'Designed enterprise DR strategies using Azure Site Recovery, Azure Backup, and Recovery Services Vault.',
      'Automated VM backup policies and failover testing via Terraform with defined RTO/RPO targets.',
    ],
    code: 'resource "azurerm_backup_policy_vm" "enterprise_daily" {\n  name                = "policy-vm-daily-rpo"\n  recovery_vault_name = azurerm_recovery_services_vault.dr.name\n}',
  },
  observability: {
    tag: 'TELEMETRY // PROACTIVE INCIDENT RESPONSE',
    title: 'Prometheus · Grafana · Azure Monitor · Log Analytics',
    points: [
      'Integrated Prometheus, Grafana, Azure Monitor, Application Insights, and Log Analytics into release workflows.',
      'Reduced mean-time-to-resolution (MTTR) and accelerated root cause analysis (RCA) across production.',
    ],
    code: 'Release Pipeline -> Deploy Telemetry Hooks -> Grafana / Azure Monitor Alerts -> Faster MTTR',
  },
};

const PIPELINE_STAGES = [
  {
    title: 'Stage 01 — Git Branching, PR Policy & JIRA Traceability',
    summary: 'Managed Git, GitHub, and Azure Repos branching workflows integrated with JIRA for full change traceability and peer-reviewed pull requests.',
    tools: ['Git', 'Azure Repos', 'GitHub', 'PR Merge Strategy', 'JIRA'],
  },
  {
    title: 'Stage 02 — Shift-Left Secret Scanning',
    summary: 'Automated repository and commit-history secret detection prior to build/apply so no credentials, tokens, or connection strings enter state or artifacts.',
    tools: ['GitLeaks', 'TruffleHog', 'Key Vault Injection'],
  },
  {
    title: 'Stage 03 — SAST & Terraform Validation',
    summary: 'Enforced static application security testing and IaC formatting/validation checks as mandatory pull-request quality gates.',
    tools: ['SonarQube', 'Checkmarx', 'terraform fmt', 'terraform validate'],
  },
  {
    title: 'Stage 04 — Enterprise Policy as Code (EPAC) & Plan',
    summary: 'Evaluated custom Azure Policy definitions, initiatives, assignments, and exemptions alongside Terraform plans across Management Groups.',
    tools: ['EPAC', 'PowerShell', 'Azure Policy', 'terraform plan'],
  },
  {
    title: 'Stage 05 — Multi-Stage Automated Release',
    summary: 'Migrated classic pipelines to standardized Azure DevOps YAML, GitHub Actions, and Jenkins templates deploying Terraform, Ansible, and Docker/AKS workloads.',
    tools: ['Azure Pipelines', 'GitHub Actions', 'Jenkins', 'Terraform', 'Ansible', 'Docker / AKS / Helm'],
  },
  {
    title: 'Stage 06 — Observability & DR Verification',
    summary: 'Connected release gates to Prometheus, Grafana, Azure Monitor, Application Insights, and Log Analytics to detect regressions immediately.',
    tools: ['Prometheus', 'Grafana', 'Azure Monitor', 'Application Insights', 'Log Analytics'],
  },
];

const FALLBACK_REPOS = [
  {
    name: 'automaticTFvars',
    description: 'PowerShell automation converting CSV resource specs into structured Terraform .tfvars files.',
    language: 'PowerShell',
    html_url: 'https://github.com/satya05836-hash/automaticTFvars',
    pushed_at: '2026-08-31T17:00:09Z',
  },
  {
    name: 'Daily_CICD_Pratice',
    description: 'Modular Parent/Child Terraform HCL infrastructure (Azure Resource Groups & Storage Accounts).',
    language: 'HCL',
    html_url: 'https://github.com/satya05836-hash/Daily_CICD_Pratice',
    pushed_at: '2026-11-13T15:57:17Z',
  },
  {
    name: 'my1stRG-Project_Git',
    description: 'Azure Resource Group Terraform codebase wired with GitHub Actions workflow automation.',
    language: 'HCL',
    html_url: 'https://github.com/satya05836-hash/my1stRG-Project_Git',
    pushed_at: '2026-08-04T18:28:19Z',
  },
  {
    name: 'terraformGenricCode_15-AUG',
    description: 'Generic reusable Terraform starter repository for cloud infrastructure experiments.',
    language: 'Terraform',
    html_url: 'https://github.com/satya05836-hash/terraformGenricCode_15-AUG',
    pushed_at: '2026-08-16T18:29:33Z',
  },
  {
    name: 'yamlTest_repo_17082026',
    description: 'YAML pipeline and CI/CD workflow testing repository.',
    language: 'YAML',
    html_url: 'https://github.com/satya05836-hash/yamlTest_repo_17082026',
    pushed_at: '2026-08-17T17:10:08Z',
  },
  {
    name: 'b18tseat-infra_satya',
    description: 'Infrastructure automation workspace repository.',
    language: 'IaC',
    html_url: 'https://github.com/satya05836-hash/b18tseat-infra_satya',
    pushed_at: '2026-08-09T16:56:24Z',
  },
];

function initTerminal() {
  const output = document.querySelector('#terminal-output code');
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-cmd');
  const chips = document.querySelectorAll('.terminal-presets .chip');

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    chips.forEach((c) => c.classList.toggle('is-active', c.dataset.cmd === cmd));
    output.textContent =
      TERMINAL_RESPONSES[cmd] ??
      `Command "${rawCmd}" not found.\n\n${TERMINAL_RESPONSES.help}`;
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      runCommand(chip.dataset.cmd);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    runCommand(input.value);
    input.value = '';
  });

  runCommand('whoami');
}

function initTopology() {
  const nodes = [...document.querySelectorAll('.topo-node')];
  const inspector = document.getElementById('node-inspector');

  const renderNode = (key) => {
    const data = TOPOLOGY_NODES[key];
    if (!data) return;

    nodes.forEach((n) => {
      const selected = n.dataset.node === key;
      n.classList.toggle('is-selected', selected);
      n.setAttribute('aria-selected', String(selected));
    });

    inspector.replaceChildren();

    const tag = document.createElement('span');
    tag.className = 'inspector-tag';
    tag.textContent = data.tag;

    const h3 = document.createElement('h3');
    h3.textContent = data.title;

    const ul = document.createElement('ul');
    ul.className = 'inspector-list';
    for (const point of data.points) {
      const li = document.createElement('li');
      li.textContent = point;
      ul.append(li);
    }

    const pre = document.createElement('pre');
    pre.className = 'inspector-code';
    const code = document.createElement('code');
    code.textContent = data.code;
    pre.append(code);

    inspector.append(tag, h3, ul, pre);
  };

  nodes.forEach((node, idx) => {
    node.addEventListener('click', () => renderNode(node.dataset.node));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const next = nodes[(idx + 1) % nodes.length];
        next.focus();
        renderNode(next.dataset.node);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = nodes[(idx - 1 + nodes.length) % nodes.length];
        prev.focus();
        renderNode(prev.dataset.node);
      }
    });
  });

  renderNode('epac');
}

function initPipeline() {
  const stageCards = document.querySelectorAll('.stage-card');
  const detail = document.getElementById('stage-detail');

  const renderStage = (idx) => {
    const stage = PIPELINE_STAGES[idx];
    if (!stage) return;

    stageCards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
    detail.replaceChildren();

    const h3 = document.createElement('h3');
    h3.textContent = stage.title;

    const p = document.createElement('p');
    p.textContent = stage.summary;
    p.style.marginBlock = '0.5rem 0.85rem';
    p.style.color = 'var(--text-secondary)';

    const ul = document.createElement('ul');
    ul.className = 'tag-list';
    for (const tool of stage.tools) {
      const li = document.createElement('li');
      li.textContent = tool;
      ul.append(li);
    }

    detail.append(h3, p, ul);
  };

  stageCards.forEach((card) => {
    card.addEventListener('click', () => renderStage(Number(card.dataset.stage)));
  });

  renderStage(0);
}

function initTimelineFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.exp-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

async function initGitHubRepos() {
  const grid = document.getElementById('repo-grid');
  const status = document.getElementById('repo-sync-status');

  const renderRepos = (repos, sourceLabel) => {
    grid.replaceChildren();
    for (const repo of repos) {
      const card = document.createElement('article');
      card.className = 'repo-card';

      const title = document.createElement('h3');
      const link = document.createElement('a');
      link.href = repo.html_url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = repo.name;
      title.append(link);

      const desc = document.createElement('p');
      desc.textContent = repo.description || 'Azure / Terraform / CI-CD engineering repository.';
      desc.style.color = 'var(--text-secondary)';
      desc.style.fontSize = '0.9rem';

      const meta = document.createElement('div');
      meta.className = 'repo-meta';
      const lang = document.createElement('span');
      lang.textContent = repo.language || 'Infrastructure';
      const updated = document.createElement('span');
      updated.textContent = repo.pushed_at ? `Updated ${repo.pushed_at.slice(0, 10)}` : '';
      meta.append(lang, updated);

      card.append(title, desc, meta);
      grid.append(card);
    }
    status.textContent = sourceLabel;
  };

  renderRepos(FALLBACK_REPOS, 'Synced snapshot · Fetching live GitHub...');

  try {
    const res = await fetch('https://api.github.com/users/satya05836-hash/repos?sort=updated&per_page=8');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      renderRepos(data, `Live GitHub API · ${data.length} public repos`);
    }
  } catch {
    status.textContent = 'Verified GitHub snapshot (offline/rate-limit safe)';
  }
}

function initUtilities() {
  const printBtn = document.getElementById('btn-print-resume');
  const copyBtn = document.getElementById('btn-copy-email');
  const toast = document.getElementById('copy-toast');

  printBtn?.addEventListener('click', () => window.print());

  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = `Copied ${email} to clipboard.`;
    } catch {
      toast.textContent = `Email: ${email}`;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTerminal();
  initTopology();
  initPipeline();
  initTimelineFilter();
  initGitHubRepos();
  initUtilities();
});
