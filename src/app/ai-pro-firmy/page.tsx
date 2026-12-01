import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/components/seo';

export const metadata = pageMetadata({
  title: 'AI pro firmy: úspora času na opakované práci',
  description:
    'Zavedení AI tam, kde firmě opravdu ušetří čas: přepis dokladů, nabídky, popisky produktů, reporty. Změříme úsporu, proškolím tým na vlastní práci, nastavím asistenta, automatizaci a pravidla podle AI Actu. Jakub Kozel.',
  path: '/ai-pro-firmy',
});

export default function Page() {
  return <ServicePage slug="ai" />;
}
