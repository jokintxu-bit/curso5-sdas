import React from 'react';
import { listCatalogEntries } from '@/lib/sda-registry';
import { SdaAppShell } from '@/components/SdaAppShell';

export default function HomePage() {
  const catalogEntries = listCatalogEntries();
  return <SdaAppShell catalogEntries={catalogEntries} />;
}
