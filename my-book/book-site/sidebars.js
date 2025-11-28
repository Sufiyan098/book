/**
 * Sidebar configuration for the book.
 */
module.exports = {
  docs: [
    'cover',
    'intro',
    {
      type: 'category',
      label: 'Foundations',
      collapsed: false,
      items: ['01-basics', '02-sensors', '03-actuators']
    },
    {
      type: 'category',
      label: 'Motion & Control',
      collapsed: true,
      items: ['04-mobility-locomotion', '05-control-planning']
    },
    {
      type: 'category',
      label: 'Systems & Safety',
      collapsed: true,
      items: ['06-software-architecture', '07-safety-ethics']
    },
    {
      type: 'category',
      label: 'Applications',
      collapsed: true,
      items: ['08-case-studies', '09-appendix-glossary']
    }
  ]
};
