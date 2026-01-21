'use client';

import React from 'react';
import { Select, Space } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { Locale } from '@/i18n/dictionaries';
import styles from './LanguageSelector.module.css';

interface LanguageSelectorProps {
  currentLocale: Locale;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLocale }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (newLocale: Locale) => {
    // Remove current locale from pathname
    const pathWithoutLocale = pathname.replace(`/${currentLocale}`, '');
    
    // Set locale cookie
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    
    // Navigate to new locale path
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  return (
    <div className={styles.selectorContainer}>
      <Space wrap>
        <Select
          value={currentLocale}
          style={{ width: "auto" }}
          onChange={handleChange}
          options={[
            { value: 'th', label: 'TH' },
            { value: 'en', label: 'EN' },
          ]}
        />
      </Space>
    </div>
  );
};

export default LanguageSelector;
