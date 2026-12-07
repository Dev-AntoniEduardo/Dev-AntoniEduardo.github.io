import type { Localized } from '../config/site'

/**
 * Nível de cada competência — ajuste com honestidade:
 *  - 'daily'    → uso no dia a dia / experiência prática
 *  - 'working'  → já usei em projetos, conhecimento funcional
 *  - 'learning' → estudando / em aprendizado
 */
export type SkillLevel = 'daily' | 'working' | 'learning'

export type Skill = { name: string; level: SkillLevel }

export type SkillCategory = {
  id: 'networking' | 'infrastructure' | 'cloud' | 'automation'
  title: Localized
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'networking',
    title: { pt: 'Redes', en: 'Networking' },
    skills: [
      { name: 'TCP/IP', level: 'daily' },
      { name: 'DNS', level: 'daily' },
      { name: 'DHCP', level: 'daily' },
      { name: 'VPN', level: 'daily' },
      { name: 'VLAN', level: 'working' },
      { name: 'Firewall', level: 'working' },
      { name: 'OSPF', level: 'learning' },
      { name: 'BGP', level: 'learning' },
    ],
  },
  {
    id: 'infrastructure',
    title: { pt: 'Infraestrutura', en: 'Infrastructure' },
    skills: [
      { name: 'Active Directory', level: 'daily' },
      { name: 'Windows Server', level: 'daily' },
      { name: 'Zimbra', level: 'daily' },
      { name: 'GLPI', level: 'daily' },
      { name: 'Linux', level: 'working' },
      { name: 'Ubuntu Server', level: 'working' },
      { name: 'Zabbix', level: 'learning' },
      { name: 'Grafana', level: 'learning' },
    ],
  },
  {
    id: 'cloud',
    title: { pt: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    skills: [
      { name: 'Git', level: 'working' },
      { name: 'GitHub', level: 'working' },
      { name: 'CI/CD', level: 'working' },
      { name: 'Docker', level: 'learning' },
      { name: 'Docker Compose', level: 'learning' },
      { name: 'AWS', level: 'learning' },
      { name: 'Infrastructure as Code', level: 'learning' },
    ],
  },
  {
    id: 'automation',
    title: { pt: 'Programação & Automação', en: 'Programming & Automation' },
    skills: [
      { name: 'Python', level: 'working' },
      { name: 'Flask', level: 'working' },
      { name: 'REST APIs', level: 'working' },
      { name: 'Bash', level: 'working' },
      { name: 'n8n', level: 'working' },
      { name: 'Go', level: 'learning' },
    ],
  },
]
