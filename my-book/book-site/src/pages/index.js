import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero', styles.hero)}>
      <h1 className={clsx('hero__title', styles.heroTitle)}>Physical AI — Humanoid Robotics</h1>
      <p className={clsx('hero__subtitle', styles.heroSubtitle)}>Build safer, smarter, and more capable humanoid robots — a practical guide with examples, code snippets, and system design advice.</p>
    </header>
  );
}

export default function Home() {
  return (
    <Layout title="Physical AI" description="A practical book on humanoid robotics">
      <main>
        <HomepageHeader />
      </main>
    </Layout>
  );
}
