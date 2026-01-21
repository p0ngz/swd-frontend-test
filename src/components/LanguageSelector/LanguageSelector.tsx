'use client';

import React from 'react';
import { Select, Space } from 'antd';
import styles from './LanguageSelector.module.css';

const handleChange = (value: string) => {
  console.log(`selected ${value}`);
};

const LanguageSelector: React.FC = () => (
  <div className={styles.selectorContainer}>
    <Space wrap>
      <Select
        defaultValue="th"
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

export default LanguageSelector;
