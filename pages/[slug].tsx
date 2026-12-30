import Head from 'next/head';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';

import Contact from '../components/Contact';
import MetaTag from '../components/MetaTag';
import GlassButton from '../components/liquid-glass/glass-button';
import { getAllPostSlugs, getPostBySlug } from '../lib/posts';
import styles from '../styles/Post.module.scss';
import type { PostPageProps } from '../types/post';

const Post = ({ htmlStr, data, coverImage, coverCreditHtml }: InferGetStaticPropsType<typeof getStaticProps>) => {
  const article = useRef<HTMLElement>(null);

  useEffect(() => {
    const frames = Array.from(article.current?.querySelectorAll<HTMLElement>('[data-post-parallax]') ?? []);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;
    const update = () => {
      frameId = 0;
      frames.forEach((frame) => {
        if (reducedMotion.matches) {
          frame.style.removeProperty('--post-parallax-y');
          frame.style.removeProperty('--post-parallax-scale');
          return;
        }
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        const isCover = frame.hasAttribute('data-article-hero');
        const offset = isCover
          ? Math.min(Math.max(-rect.top, 0) * 0.2, rect.height * 0.08)
          : (progress - 0.5) * rect.height * 0.16;
        frame.style.setProperty('--post-parallax-y', `${offset.toFixed(2)}px`);
        if (isCover) frame.style.setProperty('--post-parallax-scale', String(1 + 2 * offset / rect.height));
      });
    };
    const schedule = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reducedMotion.addEventListener('change', schedule);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reducedMotion.removeEventListener('change', schedule);
      frames.forEach((frame) => {
        frame.style.removeProperty('--post-parallax-y');
        frame.style.removeProperty('--post-parallax-scale');
      });
    };
  }, [htmlStr, coverImage]);

  return (
    <div className={styles.post}>
      <Head>
        <title>{data.title}</title>
      </Head>

      <article ref={article} className={styles.article}>
        <div className={styles.coverFrame} data-post-parallax data-article-hero>
          <img src={coverImage} alt="" className={styles.coverImage} />
        </div>

        {coverCreditHtml ? (
          <div className={styles.coverCredit} dangerouslySetInnerHTML={{ __html: coverCreditHtml }} />
        ) : null}

        <header>
          <MetaTag>{data.date}</MetaTag>
          <h1>{data.title}</h1>
          <p>{data.description}</p>
        </header>

        <section className={styles.content} dangerouslySetInnerHTML={{ __html: htmlStr }} />

        <GlassButton asChild size="sm" className={styles.link}>
          <Link href="/">go back</Link>
        </GlassButton>
      </article>

      <Contact />
    </div>
  );
};

export const getStaticPaths: GetStaticPaths<{ slug: string }> = async () => {
  const paths = getAllPostSlugs().map((slug) => ({
    params: {
      slug,
    },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PostPageProps, { slug: string }> = async ({ params }) => {
  const slug = params?.slug;

  if (!slug) {
    throw new Error('Missing slug parameter.');
  }

  return {
    props: await getPostBySlug(slug),
  };
};

export default Post;
