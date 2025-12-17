import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import StructuredData from '@site/src/components/StructuredData';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroContainer}>
        <Heading as="h1" className={styles.heroTitle}>
          工具调研知识库
        </Heading>
        <p className={styles.heroSubtitle}>
          精选开发者工具生态全景 · 提升效率，拥抱未来
        </p>
        <div className={styles.heroButtons}>
          <Link className={styles.buttonPrimary} to="/docs/AI工具全景图">
            开始探索
          </Link>
          <Link className={styles.buttonSecondary} to="/docs/AI辅助开发工具">
            AI开发工具
          </Link>
        </div>
        <div className={styles.heroStats}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>66+</div>
            <div className={styles.statLabel}>文档</div>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>20+</div>
            <div className={styles.statLabel}>分类</div>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>100+</div>
            <div className={styles.statLabel}>工具</div>
          </div>
        </div>
      </div>
    </header>
  );
}

function FeatureSection() {
  return (
    <section className={styles.features}>
      <div className={styles.featuresContainer}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>📚</div>
          <h3 className={styles.featureTitle}>系统化调研</h3>
          <p className={styles.featureDescription}>
            涵盖AI工具、开发效能、代码质量等20+分类，全面覆盖开发者工具生态
          </p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>⚡</div>
          <h3 className={styles.featureTitle}>持续更新</h3>
          <p className={styles.featureDescription}>
            紧跟技术前沿，及时更新最新工具和最佳实践，保持知识库的时效性
          </p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🎯</div>
          <h3 className={styles.featureTitle}>实战导向</h3>
          <p className={styles.featureDescription}>
            基于真实使用场景，提供深度对比分析和选型建议，助力快速决策
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="首页"
      description="精选开发者工具调研知识库，涵盖AI工具、开发效能、代码质量、数据库管理等20+分类，助力提升开发效率">
      <StructuredData type="website" />
      <HomepageHeader />
      <FeatureSection />
    </Layout>
  );
}
