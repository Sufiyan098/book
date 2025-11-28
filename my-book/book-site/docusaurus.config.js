// Docusaurus config for the book
module.exports = {
  title: 'Physical AI — Humanoid Robotics',
  tagline: 'A practical guide to physical AI, humanoid robotics, perception, control, and safety',
  url: process.env.DOCUSAURUS_URL || 'https://<your-github-username>.github.io',
  baseUrl: process.env.DOCUSAURUS_BASE_URL || '/<your-repo-name>/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: process.env.GITHUB_ORG || '<your-github-username>', // GitHub org/user name.
  projectName: process.env.GITHUB_REPO || '<your-repo-name>', // repo name.
  deploymentBranch: 'gh-pages',
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap'
  ],
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/<your-github-username>/<your-repo-name>/tree/main/'
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css')
        }
      }
    ]
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false
    },
      navbar: {
        title: 'Physical AI — Humanoid Robotics',
      logo: {
        alt: 'Physical AI Logo',
        src: 'img/logo.svg'
      },
      items: [{ type: 'doc', docId: 'intro', position: 'left', label: 'Book' }]
    },
    footer: {
      style: 'dark',
      links: [{ title: 'Docs', items: [{ label: 'Book', to: '/docs/intro' }] }],
      copyright: `Copyright © ${new Date().getFullYear()} My Book.`
    }
      },
      prism: {
        additionalLanguages: ['python', 'bash'],
        theme: require('prism-react-renderer/themes/dracula')
      }
    }
};
