import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/components/seo';

export const metadata = pageMetadata({
  title: 'AI pro firmy: školení, automatizace a zavedení AI',
  description:
    'AI školení pro firmy na vaší vlastní práci, automatizace opakovaných úloh, firemní asistent nad dokumenty a bezpečná pravidla podle AI Actu. Nejdřív změříme, kolik času úloha stojí, po měsíci, kolik jste ušetřili. Jakub Kozel.',
  path: '/ai-pro-firmy',
});

export default function Page() {
  return <ServicePage slug="ai" />;
}
