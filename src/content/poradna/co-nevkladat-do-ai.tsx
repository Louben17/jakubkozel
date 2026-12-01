import Link from 'next/link';
import DataCheck from '@/components/poradna/DataCheck';
import { AnimFigure, DataFilterAnim } from '@/components/poradna/ArticleAnims';
import { Callout, Photo } from './parts';

const TOOLS = [
  {
    name: 'ChatGPT',
    free: 'Trénuje na konverzacích, dokud to nevypnete v nastavení Ovládání dat. Dočasný chat se netrénuje.',
    biz: 'Business, Enterprise a API: ve výchozím stavu se netrénuje.',
  },
  {
    name: 'Claude',
    free: 'Volba při prvním použití, změníte ji v nastavení soukromí. Při povoleném tréninku uchování až 5 let, jinak 30 dní.',
    biz: 'Firemní tarify a API: netrénuje se.',
  },
  {
    name: 'Gemini',
    free: 'Konverzace můžou číst lidští hodnotitelé. Google žádá, ať nezadáváte důvěrné informace.',
    biz: 'Google Workspace: obsah se bez svolení nepoužívá k trénování mimo vaši doménu a nečtou ho lidé.',
  },
  {
    name: 'Microsoft 365 Copilot',
    free: 'Bezplatný Copilot pro jednotlivce má vlastní podmínky, na firemní data ho nepoužívejte.',
    biz: 'Pracuje s daty ve vašem Microsoft 365, k trénování základních modelů se podle Microsoftu nepoužívají.',
  },
];

export default function CoNevkladatDoAi() {
  return (
    <>
      <ul className="toc" aria-label="Obsah článku">
        <li>
          <a href="#pravidlo">Jedno pravidlo</a>
        </li>
        <li>
          <a href="#kontrola">Smí to do AI?</a>
        </li>
        <li>
          <a href="#trenink">Trénuje AI na vašich datech?</a>
        </li>
        <li>
          <a href="#gdpr">GDPR</a>
        </li>
        <li>
          <a href="#pravidla">Pravidla pro tým</a>
        </li>
      </ul>

      <p>
        V dubnu 2023 nahráli inženýři Samsungu do ChatGPT interní zdrojový kód. Jeden chtěl najít chybu, další nechal
        z nahrávky porady vytvořit zápis. Samsung pak generativní AI na služebních počítačích a telefonech zakázal. Od té
        doby se nástroje i jejich podmínky hodně změnily, princip ale platí dál: co vložíte do bezplatné AI, už nemáte
        pod kontrolou.
      </p>
      <p>
        Pro firmy je to aktuálnější, než se zdá. AI nejvíc času ušetří na opakované práci s doklady, tedy
        s objednávkami, fakturami, reklamacemi a nabídkami. Právě v nich jsou jména, adresy a ceny zákazníků. Než
        AI do takové práce pustíte, vyplatí se mít jasno, co do ní smí a přes jaký účet.
      </p>

      <AnimFigure caption="Pravidla fungují jako filtr: veřejné texty projdou, jména se nahradí zástupným textem, hesla zůstanou venku.">
        <DataFilterAnim />
      </AnimFigure>

      <h2 id="pravidlo">Jedno pravidlo na začátek</h2>
      <p>
        Do AI vkládejte jen to, co byste klidně poslali e-mailem externí firmě, se kterou máte smlouvu. Texty z webu,
        vlastní koncepty, obecné dotazy: klidně. Jména a kontakty zákazníků, smlouvy, mzdy: jen do firemního účtu
        a s rozmyslem. Hesla a přístupové klíče: nikdy.
      </p>
      <p>
        Rozhoduje hlavně typ účtu. Bezplatné a osobní tarify můžou podle svých podmínek používat konverzace ke zlepšování
        modelů. Firemní tarify to ve výchozím stavu nedělají a poskytovatel s vámi uzavírá smlouvu o zpracování dat.
      </p>

      <h2 id="kontrola">Smí to do AI? Rychlá kontrola</h2>
      <p>Vyberte, jaký účet používáte a co do něj chcete vložit.</p>
      <DataCheck />

      <h2 id="trenink">Trénuje AI na vašich datech? Přehled nastavení</h2>
      <div className="table-wrap">
        <table className="fmt-table">
          <caption>Data v AI nástrojích podle typu účtu (prosinec 2026)</caption>
          <thead>
            <tr>
              <th scope="col">Nástroj</th>
              <th scope="col">Bezplatný a osobní účet</th>
              <th scope="col">Firemní tarif</th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map((t) => (
              <tr key={t.name}>
                <th scope="row">{t.name}</th>
                <td>{t.free}</td>
                <td>{t.biz}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Pozor na palec nahoru a dolů pod odpovědí. U ChatGPT může zpětná vazba poslat celou konverzaci k tréninku, i
        když máte trénování vypnuté. Podmínky se mění, proto si je u svého tarifu jednou za čas zkontrolujte.
      </p>
      <Photo
        src="/poradna/co-nevkladat-do-ai-2.webp"
        alt="Ruce drží telefon s AI chatem nad stolem s vytištěnými formuláři zákazníků a prázdnou plastovou kartou"
        caption="Vyfotit formulář zákazníka a nechat ho AI přepsat je rychlé. Na osobním účtu ale jeho údaje opouštějí firmu."
      />

      <h2 id="gdpr">GDPR: co platí pro osobní údaje</h2>
      <p>
        Osobní údaj je cokoli, podle čeho jde poznat konkrétního člověka: jméno, e-mail, telefon, adresa, ale i popis
        reklamace s číslem objednávky. Když takový text vložíte do AI, zpracováváte osobní údaje a GDPR platí stejně jako
        u e-mailu nebo účetního programu.
      </p>
      <ul>
        <li>
          Potřebujete důvod ke zpracování. Vyřízení reklamace nebo objednávky ho obvykle dává, marketingové pokusy
          s databází zákazníků ne.
        </li>
        <li>
          S poskytovatelem potřebujete zpracovatelskou smlouvu. Firemní tarify ji nabízejí jako součást podmínek, osobní
          účty ne.
        </li>
        <li>
          Rodná čísla, zdravotní údaje a další citlivé údaje do AI dávejte jen výjimečně a s jasným právním důvodem.
          Většinou se dají vynechat.
        </li>
        <li>
          Když to jde, data anonymizujte. „Zákazník A reklamuje boty z objednávky ze 3. listopadu“ AI stačí stejně jako
          celé jméno.
        </li>
      </ul>
      <p>Berte to jako přehled. U citlivých dat se poraďte s pověřencem pro ochranu osobních údajů nebo s právníkem.</p>

      <h2 id="pravidla">Pravidla používání AI pro tým na jednu stránku</h2>
      <p>
        Zakázat AI obvykle nepomůže, lidé ji pak používají potají na osobních účtech. Líp funguje krátký dokument,
        který každý pochopí za dvě minuty:
      </p>
      <ol>
        <li>Které nástroje smíme používat a že pracovní věci patří jen do firemního účtu.</li>
        <li>Co do AI patří, co jen anonymizované a co nikdy, ideálně jako semafor.</li>
        <li>Že výstup AI vždycky čte člověk, než odejde ven, a čísla, ceny a právní tvrzení ověřuje.</li>
        <li>Na koho se obrátit, když si někdo není jistý, nebo když se něco do AI dostalo omylem.</li>
      </ol>
      <Photo
        src="/poradna/co-nevkladat-do-ai-3.webp"
        alt="Vedoucí ukazuje týmu plakát rozdělený na zelený, oranžový a červený sloupec, kolegové u stolu s notebooky poslouchají"
        caption="Semafor na zdi zabere jednu poradu a lidé pak vědí, co do AI patří."
      />
      <p>
        Pravidla a krátké školení jsou zároveň základ AI gramotnosti, kterou firmám ukládá AI Act. Víc v článku{' '}
        <Link href="/poradna/ai-ve-firme">AI ve firmě</Link>, kde je i kalkulačka úspory na opakovaných úlohách. Jak
        z AI dostat použitelné výstupy, popisuje článek{' '}
        <Link href="/poradna/jak-psat-prompty">Jak psát prompty</Link>.
      </p>
      <Callout title="Pravidla a školení na míru">
        <p>
          Pravidla pro vaši firmu, výběr a nastavení firemního tarifu i školení týmu najdete v nabídce{' '}
          <Link href="/ai-pro-firmy">AI pro firmy</Link>.
        </p>
      </Callout>
    </>
  );
}
