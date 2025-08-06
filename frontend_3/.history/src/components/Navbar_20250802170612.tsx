// components/Navbar.tsx
import Link from 'next/link';
import { useMantineColorScheme, useComputedColorScheme, ActionIcon, Container, Group } from '@mantine/core';
import { IconSun, IconMoon } from '@tabler/icons-react';
import cx from 'clsx';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light');

  const toggleTheme = () => {
    setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={styles.navbar}>
      <Container size="lg" className={styles.inner}>
        <div className={styles.logo}>
          <Link href="/">chuan wardrobe</Link>
        </div>

        <Group gap="lg" className={styles.links}>
          <Link className={styles.link} href="/about">about</Link>
          <Link className={styles.link} href="/wear">wear</Link>
          <Link className={styles.link} href="/collection">collection</Link>
          <Link className={styles.link} href="/stats">stats</Link>
          <ActionIcon
            onClick={toggleTheme}
            variant="outline"
            color={computedColorScheme === 'light' ? "var(--mantine-color-yellow-0)" : "var(--mantine-color-blue-filled)"}
            aria-label="Toggle color scheme"
            className={styles.toggle}
          >
            {computedColorScheme === 'light' ? <IconMoon size={18} /> : <IconSun size={18} color="var(--mantine-color-yellow-0)"/>}
          </ActionIcon>
        </Group>
      </Container>
    </div>
  );
}