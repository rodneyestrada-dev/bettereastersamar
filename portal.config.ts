/**
 * Better Eastern Samar — budget transparency portal for Eastern Samar (Region VIII).
 * Scope: the Eastern Samar district engineering office ledger, plus every line
 * whose record names "Eastern Samar". The word "Samar" also occurs inside
 * "Northern Samar" and in Samar Province (a separate province), so every
 * Samar Province / Northern Samar line and program family is excluded by hand,
 * with reasons, below — published on the About page. Barangay-name collisions
 * (e.g. San Isidro, San Roque) inside Eastern Samar municipalities are kept.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'eastern-samar',
  kind: 'province',
  name: 'Eastern Samar',
  shortName: 'Eastern Samar',
  operator: { name: 'Rodney Estrada', url: 'https://github.com/rodneyestrada-dev' },
  siteUrl: 'https://bettereastersamar.vercel.app',
  scope: {
    offices: [
      'Eastern Samar District Engineering Office',
    ],
    places: [{ label: 'Eastern Samar', region: 'VIII' }],
    districts: [
      'leg:eastern-samar:lone',
    ],
    exclude: [
      { key: 'fmr:house_only:ib:p715:r10', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:pair:nep_fmr:p38:r13:ib:p714:r14', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:pair:nep_fmr:p38:r8:ib:p714:r9', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:house_only:ib:p714:r6', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p716:r3', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:pair:nep_fmr:p38:r11:ib:p714:r12', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:house_only:ib:p715:r2', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:house_only:ib:p715:r3', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:pair:nep_fmr:p37:r17:ib:p714:r2', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:pair:nep_fmr:p38:r10:ib:p714:r11', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:pair:nep_fmr:p38:r12:ib:p714:r13', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:pair:nep_fmr:p38:r2:ib:p714:r3', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:pair:nep_fmr:p38:r3:ib:p714:r4', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:pair:nep_fmr:p38:r4:ib:p714:r5', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:pair:nep_fmr:p38:r6:ib:p714:r7', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:pair:nep_fmr:p38:r7:ib:p714:r8', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p715:r13', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p715:r14', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p716:r2', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p715:r11', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p716:r10', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:house_only:ib:p716:r11', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:house_only:ib:p716:r4', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p716:r8', reason: 'Samar Province project (location/administration outside Eastern Samar) — excluded; this line belongs to the Samar Province portal.' },
      { key: 'fmr:house_only:ib:p716:r12', reason: 'Northern Samar project — Northern Samar is a separate province.' },
      { key: 'fmr:nep_only:nep_fmr:p38:r5', reason: 'Not attributable to Eastern Samar by any record field — excluded to keep the portal strictly Eastern Samar.' },
      { key: 'gaa:18-001|regionwide  nationwide  roads and bridges  consultancy services for preliminary data collection and rapid viability assessment of traffic and environmental impact for the proposed samarnorthern samareastern samar road projects', reason: 'Regionwide/multi-province program whose coverage includes Northern Samar — excluded to keep the portal strictly Eastern Samar.' },
    ],
  },
  reporting: { enabled: false },
});
