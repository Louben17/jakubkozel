import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/components/seo';

export const metadata = pageMetadata({
  title: 'AI školení a zavedení AI ve firmě',
  description:
    'Školení umělé inteligence pro firmy a týmy, výběr nástrojů (ChatGPT, Claude, Gemini, Copilot), firemní AI asistent nad vašimi dokumenty, automatizace a pravidla podle AI Actu. Jakub Kozel.',
  path: '/ai-pro-firmy',
});

export default function Page() {
  return <ServicePage slug="ai" />;
}
