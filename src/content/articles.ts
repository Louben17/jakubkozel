import type { Faq, Service } from '@/components/services';

export type Article = {
  slug: string;
  title: string; // <title> a nadpis
  short: string; // krátký název do karet a drobečkové navigace
  description: string; // meta description
  lead: string;
  service: Service['slug']; // obor, ke kterému článek patří (barvy, odkazy, CTA)
  published: string; // ISO datum
  updated?: string;
  minutes: number;
  imageAlt: string; // hero fotka je v public/poradna/<slug>.webp
  faq?: Faq[];
};

// Poradna – jen metadata (těla článků jsou v ./poradna/*.tsx, ať se nenačítají do podstránek oborů)
export const ARTICLES: Article[] = [
  {
    slug: 'jak-zadavat-ukoly-ai',
    title: 'Jak zadávat úkoly AI: poskládat prompt, rozdělit práci na kroky a zkontrolovat výsledek',
    short: 'Jak zadávat úkoly AI',
    description:
      'Jak zadat AI větší práci, aby ji nikdo nemusel předělávat. Pořadí částí promptu, rozdělení na kroky, zadání pro agenta, kontrola v nové konverzaci a plánovač s hotovými prompty pro nabídku, report, popisky i článek.',
    lead: 'Na krátký e-mail stačí jedna věta. Nabídku, report nebo sto popisků už AI najednou pokazí. Jak práci rozdělit na kroky, jak poskládat prompt, co napsat agentovi a podle čeho poznat, že je výsledek v pořádku.',
    service: 'ai',
    published: '2026-12-07',
    minutes: 8,
    imageAlt: 'Majitel malé firmy skládá na stole do řady pět barevných kartiček jako kroky plánu, vedle má notebook se schématem propojených bloků',
    faq: [
      {
        q: 'Jak správně zadat úkol umělé inteligenci?',
        a: 'Vložte nejdřív podklady a pod ně napište situaci, úkol, pravidla a podobu výstupu. U větší práce rozdělte úkol na kroky, po každém si nechte ukázat mezivýsledek a až po kontrole pokračujte.',
      },
      {
        q: 'Co je řetězení promptů?',
        a: 'Rozdělení jedné velké práce na několik promptů, kdy další krok vychází z výsledku předchozího. U cenové nabídky třeba požadavky, chybějící údaje, výpočet a teprve nakonec text. Chyba se zachytí dřív, než se dostane do hotového dokumentu.',
      },
      {
        q: 'Jaký je rozdíl mezi AI chatem a agentem?',
        a: 'Chat odpovídá na jednotlivé zprávy. Agent si práci rozplánuje sám, otevírá soubory, hledá na webu a pokračuje, dokud není hotovo. Proto potřebuje předem vědět, co nesmí a jak má vypadat hotový výsledek.',
      },
      {
        q: 'Proč AI v dlouhé konverzaci odpovídá hůř?',
        a: 'Na začátku si domyslí, co nevěděla, a dál na tom staví. Podle výzkumu z roku 2025 byly výsledky u zadání po kouskách v průměru o 39 % horší než u zadání najednou. Když nepomůžou dvě opravy, nechte si konverzaci shrnout a začněte novou.',
      },
      {
        q: 'Jak zkontrolovat, že AI odpověděla správně?',
        a: 'Otevřete novou konverzaci, vložte podklady i výsledek a nechte vypsat jen chyby podle konkrétních kritérií. Součty přepočítejte v tabulce a ceny, jména a termíny porovnejte s podklady sami.',
      },
    ],
  },
  {
    slug: 'skilly-a-md-soubory',
    title: 'Skilly a MD soubory: jak AI jednou naučit, jak se to u vás dělá',
    short: 'Skilly a MD soubory',
    description:
      'Co je MD soubor, SKILL.md, CLAUDE.md a AGENTS.md a jak z nich udělat firemní postupy, kterých se AI drží. Příklad skillu, generátor ke stažení, kam ho nahrát v Claude a ChatGPT a na co si dát pozor.',
    lead: 'V každém novém chatu vysvětlujete AI totéž: jak píšete, odkud brát ceny, co nesmí. Dá se to napsat jednou do textového souboru, který si AI načte sama. Co jsou skilly a MD soubory a jak si vlastní napsat bez programování.',
    service: 'ai',
    published: '2026-12-07',
    minutes: 8,
    imageAlt: 'Žena v malé kanceláři vytahuje kartičku z dřevěné kartotéky s barevnými kartami, vedle má notebook s otevřeným dokumentem',
    faq: [
      {
        q: 'Co je soubor MD a jak ho otevřít?',
        a: 'Textový soubor ve formátu Markdown, kde se nadpisy a seznamy značí obyčejnými znaky, třeba křížkem nebo pomlčkou. Otevřete ho v Poznámkovém bloku nebo v jakémkoli jiném textovém editoru.',
      },
      {
        q: 'Co je AI skill?',
        a: 'Složka se souborem SKILL.md, ve kterém je popsaný postup na jednu opakovanou práci. AI zná název a popis skillu a celý postup si načte, až když se taková práce objeví.',
      },
      {
        q: 'Jaký je rozdíl mezi SKILL.md, CLAUDE.md a AGENTS.md?',
        a: 'CLAUDE.md a AGENTS.md obsahují pravidla, která platí pořád, a AI je čte na začátku práce ve složce. SKILL.md popisuje jednu konkrétní práci a načte se jen tehdy, když je potřeba.',
      },
      {
        q: 'Fungují skilly i v ChatGPT?',
        a: 'Ano, podle nápovědy OpenAI v tarifech Business, Enterprise a Edu podle nastavení firmy. Claude je má ve všech tarifech včetně bezplatného. Jinde můžete text souboru vložit do pokynů projektu nebo přímo do chatu.',
      },
      {
        q: 'Musím umět programovat, abych napsal skill?',
        a: 'Ne. Skill je text s názvem, popisem a postupem. Nejjednodušší je udělat práci s AI jednou v chatu a pak ji požádat, ať z konverzace skill napíše.',
      },
    ],
  },
  {
    slug: 'web-pro-ai-agenty',
    title: 'Jak připravit web a e-shop pro AI roboty a agenty',
    short: 'Web pro AI roboty a agenty',
    description:
      'Jak nastavit firemní web a e-shop, aby je ChatGPT, Gemini, Claude a Perplexity přečetly a doporučily. robots.txt s generátorem, strukturovaná data, llms.txt, produktový feed, ovládání pro agenty a kontrolní seznam.',
    lead: 'Zákazníci se na produkty a firmy ptají AI a ta jim pošle tři tipy. Jak nastavit robots.txt, obsah, strukturovaná data a produktový feed, aby vás roboti přečetli a agenti dokázali objednat. A co klidně vynechat.',
    service: 'ai',
    published: '2026-12-07',
    minutes: 10,
    imageAlt: 'Malý bílý robot s fialovým displejem stojí na pultu obchodu před regály s hrnky, textilem a krabicemi, v pozadí majitel s notebookem',
    faq: [
      {
        q: 'Jak dostat firmu do odpovědí ChatGPT?',
        a: 'V robots.txt povolte robota OAI-SearchBot, mějte ceny, služby a kontakty na webu jako text a odpovídejte konkrétně na otázky zákazníků. Zařazení do odpovědí zaručit nejde, tímhle mu ale přestanete bránit.',
      },
      {
        q: 'Mám v robots.txt zablokovat GPTBot?',
        a: 'Záleží na vás. GPTBot sbírá texty k trénování modelů a na vyhledávání v ChatGPT nemá vliv, to obstarává OAI-SearchBot. Kdo chce, aby o něm AI věděla co nejvíc, nechá povolené oba.',
      },
      {
        q: 'Potřebuje web soubor llms.txt?',
        a: 'Nutně ne. Google ho pro vyhledávání nepoužívá a pozice nezlepší ani nezhorší. Přidat ho můžete, až budete mít hotový robots.txt, texty a strukturovaná data.',
      },
      {
        q: 'Dá se v Česku nakupovat přímo v ChatGPT?',
        a: 'V prosinci 2026 ne. Nakupování v ChatGPT je spuštěné v USA a platí se i tam v e-shopu. Českým obchodům může ChatGPT přivést zákazníka na stránku produktu.',
      },
      {
        q: 'Co je potřeba v e-shopu upravit pro AI agenty?',
        a: 'Parametry, cenu, dostupnost, dopravu a vrácení v textu i ve feedu, opravdová tlačítka a popsaná pole formulářů, žádná okna přes obsah a objednávku bez registrace s konečnou cenou před odesláním.',
      },
    ],
  },
  {
    slug: 'automatizace-s-ai',
    title: 'Automatizace procesů s AI: co se vyplatí předat a co nechat lidem',
    short: 'Automatizace s AI',
    description:
      'Které firemní procesy automatizovat s AI a které ne. Tři úrovně od chatu po automatizaci, Power Automate, Make, Zapier a n8n, kontrola člověkem, pilot za čtyři týdny a kalkulačka návratnosti.',
    lead: 'Kopírovat texty do ChatGPT a zpátky ušetří pár minut. Automatizace ušetří hodiny: e-mail s objednávkou přijde, AI ji zapíše do systému a člověk schvaluje jen sporné případy. Které úlohy se na to hodí a jak začít.',
    service: 'ai',
    published: '2026-12-03',
    minutes: 8,
    imageAlt: 'Vedoucí provozu v kanceláři malého skladu se dívá na monitor se schématem propojených bloků, na stole leží stoh faktur',
    faq: [
      {
        q: 'Jaké procesy se vyplatí automatizovat pomocí AI?',
        a: 'Ty, které se dělají často, vstup přichází pořád v podobné formě, rozhoduje se podle pravidel a chyba nestojí moc. Typicky přepis objednávek a faktur z PDF, třídění e-mailů, popisky produktů nebo pravidelné reporty.',
      },
      {
        q: 'Jaký je rozdíl mezi AI chatem a automatizací?',
        a: 'V chatu člověk vkládá text a kopíruje odpověď. Automatizace se spustí sama, když přijde e-mail nebo soubor, AI v ní je jeden krok a výsledek se zapíše tam, kam patří. Člověk zasahuje jen u výjimek.',
      },
      {
        q: 'Čím automatizovat bez programátora?',
        a: 'Firmy v Microsoft 365 obvykle začínají s Power Automate. Pro propojení různých aplikací se hodí Make nebo Zapier. Kdo chce mít data na vlastním serveru, může použít n8n, potřebuje ale někoho, kdo se o server postará.',
      },
      {
        q: 'Je bezpečné nechat AI zapisovat do účetnictví nebo systému?',
        a: 'Jen s pojistkami. AI má vracet i to, co nenašla, výsledek kontrolují pravidla a sporné případy, platby a odeslání ven schvaluje člověk. Začněte s kontrolou všeho a omezujte ji podle naměřených chyb.',
      },
      {
        q: 'Za jak dlouho se automatizace vrátí?',
        a: 'Záleží na objemu. U úlohy, která se dělá stokrát měsíčně a ušetří pár minut na každém případu, se sestavení obvykle vrátí během několika měsíců. U úlohy, která se dělá párkrát do měsíce, se nevrátí nikdy. Spočítejte si to v kalkulačce v článku.',
      },
    ],
  },
  {
    slug: 'firemni-ai-asistent',
    title: 'Firemní AI asistent nad vlastními dokumenty: jak na to, aby nevymýšlel',
    short: 'Firemní AI asistent',
    description:
      'Jak postavit AI asistenta, který odpovídá z firemních ceníků, směrnic a postupů. Jak funguje RAG, Projekty v ChatGPT a Claude, Copilot, NotebookLM nebo vlastní řešení, úklid podkladů, test na 30 otázkách a chatbot na webu.',
    lead: 'Jaká je lhůta, kde je vzor smlouvy, kolik stojí doprava? Asistent nad firemními dokumenty odpoví za pár vteřin a ukáže zdroj. Kterou cestou ho postavit, jak připravit podklady a jak ho otestovat, aby si nevymýšlel.',
    service: 'ai',
    published: '2026-12-03',
    minutes: 8,
    imageAlt: 'Pracovnice zákaznické podpory se sluchátky u notebooku s AI chatem, odpověď odkazuje na zvýrazněnou pasáž dokumentu, vedle leží ceník a katalog',
    faq: [
      {
        q: 'Jak naučit AI firemní dokumenty?',
        a: 'Model se dokumenty neučí. Při každé otázce se v nich vyhledají související pasáže a model odpoví z nich. Stačí dokumenty nahrát do Projektu v ChatGPT nebo Claude, do Copilota v Microsoft 365, do NotebookLM, nebo postavit vlastního asistenta přes API.',
      },
      {
        q: 'Co je RAG?',
        a: 'Retrieval-augmented generation, česky generování s vyhledáváním. Systém k otázce dohledá relevantní části dokumentů a pošle je modelu, který z nich sestaví odpověď. Díky tomu odpovídá z vašich podkladů a umí uvést zdroj.',
      },
      {
        q: 'Jak zabránit tomu, aby si asistent vymýšlel?',
        a: 'Uklizené podklady s jednou platnou verzí, pokyn odpovídat jen z dokumentů a přiznat, když odpověď nenajde, uvádění zdroje u každé odpovědi a pravidelný test na sadě skutečných otázek.',
      },
      {
        q: 'Použije poskytovatel naše dokumenty k trénování AI?',
        a: 'Ve firemních tarifech ChatGPT, Claude, Microsoft 365 Copilot a Google Workspace podle podmínek poskytovatelů ne. U bezplatných a osobních účtů to tak být nemusí, proto firemní dokumenty patří jen do firemního tarifu.',
      },
      {
        q: 'Může AI chatbot odpovídat zákazníkům na webu?',
        a: 'Ano, ale firma odpovídá za to, co napíše. Zákazník musí vědět, že mluví s AI, chatbot má mít jasně dané, o čem mluví, slevy a reklamace předávat člověku a vždycky nabídnout kontakt na člověka.',
      },
    ],
  },
  {
    slug: 'bezpecnost-ai-ve-firme',
    title: 'Bezpečnost AI ve firmě: stínová AI, skryté pokyny v dokumentech a asistenti s přístupem k e-mailu',
    short: 'Bezpečnost AI ve firmě',
    description:
      'Rizika AI ve firmě a jak se jim bránit: stínová AI na osobních účtech, prompt injection neboli skryté pokyny v dokumentech, příliš velká oprávnění asistentů a vymyšlené odpovědi. Kontrolní seznam, pravidla a postup při úniku.',
    lead: 'Většina lidí, kteří v práci používají AI, si nosí vlastní nástroje. A asistenti s přístupem k e-mailu a dokumentům jdou přemluvit textem, který čtou. Jaká rizika AI ve firmě hrozí a co proti nim udělat bez zákazů.',
    service: 'ai',
    published: '2026-12-03',
    minutes: 8,
    imageAlt: 'Správce IT malé firmy u dvou monitorů s fialovými štíty a stavovými tečkami, na stole notebook s krytkou kamery a visací zámek',
    faq: [
      {
        q: 'Co je stínová AI?',
        a: 'AI nástroje, které zaměstnanci používají k práci bez vědomí firmy: osobní účty v chatbotech, doplňky do prohlížeče nebo aplikace na zápisy z porad. Firma pak neví, kde její data jsou.',
      },
      {
        q: 'Co je prompt injection?',
        a: 'Útok, při kterém je v dokumentu, e-mailu nebo na webu schovaný text, který AI asistent vezme jako pokyn. Třeba bílé písmo ve faktuře, které asistenta žádá, ať pošle kontakty na cizí adresu.',
      },
      {
        q: 'Jak se bránit skrytým pokynům v dokumentech?',
        a: 'Spolehlivá ochrana na úrovni modelu zatím není. Pomáhá omezit, co asistent smí: dát mu jen nutná oprávnění, oddělit čtení obsahu zvenku od přístupu k citlivým datům a nechat odeslání ven, platby a mazání potvrzovat člověkem.',
      },
      {
        q: 'Je bezpečné dát AI asistentovi přístup k e-mailu?',
        a: 'Jen s omezeními. Asistent, který čte cizí e-maily, vidí citlivá data a umí posílat zprávy, je zranitelný vůči podvrženým pokynům. Nechte ho číst a připravovat koncepty, ale odeslání ať potvrdí člověk.',
      },
      {
        q: 'Co dělat, když zaměstnanec vloží citlivá data do AI?',
        a: 'Nahlásit to určené osobě, smazat konverzaci, změnit hesla nebo klíče, které unikly, a zjistit, co přesně odešlo. U osobních údajů posoudit, jestli únik do 72 hodin nahlásit Úřadu pro ochranu osobních údajů.',
      },
    ],
  },
  {
    slug: 'co-nevkladat-do-ai',
    title: 'Co do ChatGPT nikdy nevkládat: firemní data, GDPR a nastavení účtu',
    short: 'Co nevkládat do AI',
    description:
      'Hesla, rodná čísla, data zákazníků i zdrojový kód. Co do ChatGPT, Claude a Gemini patří a co ne, jak vypnout trénování na vašich datech, proč firemní tarif a co na to GDPR. S kontrolou podle typu dat.',
    lead: 'V roce 2023 vložili inženýři Samsungu do ChatGPT interní zdrojový kód a firma pak AI na služebních zařízeních zakázala. Co do AI patří, co ne a jak nastavit účet, aby firemní data zůstala firemní.',
    service: 'ai',
    published: '2026-12-01',
    minutes: 7,
    imageAlt: 'Notebook s otevřeným AI chatem na stole vedle složky dokumentů s červenou pečetí, visacího zámku a fialového lepicího papírku',
    faq: [
      {
        q: 'Používá ChatGPT moje data k trénování?',
        a: 'U bezplatného účtu a osobních tarifů ano, pokud to v nastavení Ovládání dat (Data Controls) nevypnete. Firemní tarify ChatGPT Business a Enterprise a přístup přes API OpenAI podle svých podmínek k trénování ve výchozím stavu nepoužívá.',
      },
      {
        q: 'Je používání ChatGPT v souladu s GDPR?',
        a: 'Záleží na tom, co do něj vkládáte. Osobní údaje zákazníků a zaměstnanců patří jen do firemního tarifu, ke kterému máte s poskytovatelem zpracovatelskou smlouvu. Na osobních účtech je nahraďte zástupným textem, třeba „Zákazník A“.',
      },
      {
        q: 'Jak vypnout trénování na mých datech v Claude?',
        a: 'Anthropic se uživatelů osobních tarifů ptá, jestli smí konverzace použít ke zlepšování modelů, a volbu jde kdykoli změnit v nastavení soukromí. Pokud trénování povolíte, data se uchovávají až pět let. Firemní tarify a API se k tréninku nepoužívají.',
      },
      {
        q: 'Čtou moje konverzace s AI lidé?',
        a: 'U bezplatných verzí to vyloučit nejde. Google v nápovědě ke Gemini uvádí, že konverzace můžou procházet lidští hodnotitelé, a žádá, ať do něj nezadáváte důvěrné informace. U Gemini ve firemním Google Workspace se podle Googlu obsah bez svolení lidmi nekontroluje.',
      },
      {
        q: 'Mají zaměstnanci používat AI na osobních účtech?',
        a: 'Na pracovní data ne. Firma nad osobními účty nemá kontrolu a neví, co v nich zůstalo. Lepší je dát lidem firemní účet a jednoduchá pravidla. Zákaz obvykle vede k tomu, že lidé AI používají potají.',
      },
    ],
  },
  {
    slug: 'jak-psat-prompty',
    title: 'Proč vám AI píše nepoužitelné texty: jak psát prompty, které fungují',
    short: 'Jak psát prompty',
    description:
      'AI píše obecné texty, když dostane obecné zadání. Šest věcí, které patří do promptu, příklad před a po, jak z dobrého zadání udělat šablonu pro opakovanou práci, a skládačka zadání pro ChatGPT, Claude, Gemini i Copilot.',
    lead: '„Napiš popis produktu“ dá text, který by mohl stát v kterémkoli e-shopu. S pár údaji navíc AI napíše něco, co stačí přečíst a vložit. A když zadání uložíte jako šablonu, ušetří vám čas u každého dalšího produktu.',
    service: 'ai',
    published: '2026-12-01',
    minutes: 7,
    imageAlt: 'Majitelka obchodu u notebooku píše do AI chatu dlouhé strukturované zadání, vedle leží zápisník se seznamem',
    faq: [
      {
        q: 'Co je prompt?',
        a: 'Zadání, které AI napíšete. Čím víc v něm je informací o čtenáři, cíli a faktech, tím méně si AI musí domýšlet a tím lepší text napíše.',
      },
      {
        q: 'Jak napsat dobrý prompt?',
        a: 'Napište úkol, pro koho text je, čeho má dosáhnout, fakta, ze kterých má vycházet, tón a délku a čemu se vyhnout. Nakonec AI požádejte, ať se doptá na to, co jí chybí.',
      },
      {
        q: 'Proč si AI vymýšlí?',
        a: 'Jazykový model doplňuje nejpravděpodobnější pokračování textu. Když mu chybí fakta, doplní taková, která vypadají věrohodně. Dejte mu fakta do zadání, napište, ať si nic nedomýšlí, a čísla, ceny a termíny vždycky zkontrolujte.',
      },
      {
        q: 'Funguje stejný prompt v ChatGPT, Claude i Gemini?',
        a: 'Ano. Principy dobrého zadání jsou u všech stejné. Rozdíl mezi nástroji je pro běžné texty menší než rozdíl mezi dobrým a špatným zadáním.',
      },
      {
        q: 'Mám AI psát česky, nebo anglicky?',
        a: 'Česky. Velké modely češtině rozumí dobře a odpovídají v ní. Text po AI ale vždycky přečtěte, občas použije kostrbatou vazbu nebo doslovný překlad z angličtiny.',
      },
    ],
  },
  {
    slug: 'ai-ve-firme',
    title: 'AI ve firmě: kde opravdu ušetří čas a jak ji zavést krok za krokem',
    short: 'AI ve firmě',
    description:
      'Kde AI v malé firmě opravdu šetří: opakovaná práce s doklady, tabulkami a nabídkami. Modelové příklady úspory, kalkulačka na vašich úlohách, postup zavedení v pěti krocích, výběr nástroje a povinnosti podle AI Actu.',
    lead: 'Že AI napíše e-mail, už nikoho nepřekvapí. Skutečná úspora je v práci, kterou někdo dělá třicetkrát týdně stejně: přepis objednávek, popisky produktů, nabídky z ceníku. Jak takové úlohy najít, změřit a předat AI.',
    service: 'ai',
    published: '2026-12-01',
    minutes: 8,
    imageAlt: 'Žena a muž v malé firmě sedí u dřevěného stolu nad notebookem s otevřeným AI asistentem a společně procházejí odpověď',
    faq: [
      {
        q: 'Jak začít s AI ve firmě?',
        a: 'Vyberte jednu úlohu, která se opakuje aspoň několikrát týdně, a týden měřte, kolik času zabere. Sepište pravidla, co do AI smí a co ne, připravte podklady a vzor a měsíc to zkoušejte s lidmi, kteří úlohu dělají nejčastěji. Pak změřte znovu.',
      },
      {
        q: 'Na čem AI ve firmě ušetří nejvíc času?',
        a: 'Na opakované práci s jasným vstupem a výstupem, kterou jde rychle zkontrolovat. Typicky přepis objednávek a faktur z PDF do systému, popisky produktů z parametrů, nabídky podle ceníku, pravidelné reporty z tabulek nebo dohledávání ve smlouvách a směrnicích.',
      },
      {
        q: 'Který AI nástroj je pro firmu nejlepší?',
        a: 'Záleží hlavně na tom, v čem firma pracuje. Kdo má Microsoft 365, vyzkouší Copilot, kdo Google Workspace, Gemini. Na samostatnou práci s texty a dokumenty se hodí ChatGPT nebo Claude. Důležitější než značka je firemní tarif s jasnými podmínkami pro data.',
      },
      {
        q: 'Je bezpečné dávat do AI firemní data?',
        a: 'S firemním tarifem a jasnými pravidly ano. Firemní tarify velkých poskytovatelů podle svých podmínek data zákazníků k trénování nepoužívají. Hesla, osobní údaje zákazníků a dokumenty pod smlouvou o mlčenlivosti ale do bezplatných a osobních účtů nepatří.',
      },
      {
        q: 'Co firmám ukládá AI Act?',
        a: 'Při běžném používání AI hlavně dvě věci. Lidé, kteří s AI pracují, jí mají rozumět (povinnost platí od února 2025). Od srpna 2026 musí být zákazníkovi jasné, že mluví s chatbotem, a uměle vytvořená videa a fotky skutečných lidí musí být označené. Přísná pravidla pro vysoce rizikové systémy, například při náboru, platí až od prosince 2027.',
      },
      {
        q: 'Kolik stojí zavedení AI ve firmě?',
        a: 'Firemní tarify běžných AI asistentů stojí obvykle stovky korun na osobu měsíčně. K tomu připočtěte čas na zaučení, zhruba jeden pracovní den na člověka. Kolik se vrátí, spočítáte v kalkulačce v článku na vlastních úlohách.',
      },
    ],
  },
  {
    slug: 'vazba-brozury',
    title: 'Vazba brožury a knihy: V1, V2, V4, V8 a jak spočítat hřbet',
    short: 'Vazby V1 až V8',
    description:
      'Druhy vazeb tiskovin: V1 sešitá, V2 lepená, V4 šitá nití, V7 a V8 v tuhých deskách. Kdy kterou zvolit, kolik stran musí brožura mít a kalkulačka šířky hřbetu podle počtu stran a papíru.',
    lead: 'Tenká brožura se sešívá sponkami (V1), silnější katalog se lepí (V2) a kniha, která má vydržet, se šije nití. Kterou vazbu zvolit, proč musí sedět počet stran a jak široký bude hřbet.',
    service: 'dtp',
    published: '2026-12-01',
    minutes: 7,
    imageAlt: 'Čtyři publikace s indigovými a korálovými obálkami vedle sebe na lněném ubrusu: sešitá brožura, lepená brožura, brožura šitá nití a kniha v tuhých deskách',
    faq: [
      {
        q: 'Jaký je rozdíl mezi vazbou V1 a V2?',
        a: 'V1 je sešitá vazba: archy se vloží do sebe a v přehybu se sešijí sponkami. Nemá hřbet a hodí se zhruba do 64 stran. V2 je lepená vazba: listy se ve hřbetu slepí a vlepí do obálky. Má rovný hřbet a hodí se od zhruba 40 stran výš.',
      },
      {
        q: 'Kolik stran musí mít sešitá brožura?',
        a: 'Násobek čtyř, protože každý přeložený arch má čtyři strany. Brožura tedy může mít 8, 12, 16 nebo 20 stran, ale ne 10 nebo 18. Počítají se i obálka a prázdné strany.',
      },
      {
        q: 'Jak spočítat šířku hřbetu?',
        a: 'Počet listů (polovina stran) vynásobte tloušťkou jednoho listu a přičtěte obálku. Tloušťka listu v mm je gramáž × objem papíru / 1000. Například 96 stran na matné křídě 115 g: 48 × 0,115 mm = 5,5 mm, s obálkou asi 6 mm. Přesnou hodnotu potvrdí tiskárna.',
      },
      {
        q: 'Co znamená vazba V8?',
        a: 'Knihu v tuhých deskách, které jsou potažené jedním materiálem: plátnem, potištěným laminovaným potahem (V8a), nebo papírem (V8b). Pokud mají desky hřbet z plátna a zbytek z papíru, jde o poloplátěnou vazbu V7.',
      },
      {
        q: 'Která vazba vydrží nejdéle?',
        a: 'Šitá nití, tedy V4 nebo kniha v deskách se šitým blokem. Listy nevypadávají a kniha se dobře otevírá. Lepená vazba s PUR lepidlem je také velmi pevná a levnější.',
      },
    ],
  },
  {
    slug: 'velikost-obrazku-pro-web',
    title: 'Velikost obrázků pro web: kolik pixelů, jaký formát a kolik kB',
    short: 'Obrázky pro web',
    description:
      'Fotka přes celou šířku webu má 1920–2560 px, obrázek v textu 1200–1600 px. Jaký formát zvolit (WebP, AVIF, JPEG, PNG, SVG), kolik kB je moc, proč dvojnásobek kvůli displejům a kalkulačka rozměru podle místa na stránce.',
    lead: 'Fotka z foťáku má 6000 px a 10 MB, webu stačí zlomek. Jaký rozměr zvolit pro úvodní fotku, obrázek v článku i náhled, kdy použít WebP a proč by mobil neměl stahovat obrázek určený pro monitor.',
    service: 'webdesign',
    published: '2026-12-01',
    minutes: 7,
    imageAlt: 'Notebook a mobil na světlém stole zobrazují stejný web s velkou fotkou hor a mřížkou menších fotek',
    faq: [
      {
        q: 'Jakou velikost má mít obrázek na web?',
        a: 'Takovou, jak široký je na stránce, a kvůli displejům s vysokou hustotou ještě dvakrát. Fotka přes celou šířku má 1920 až 2560 px, obrázek v textu 1200 až 1600 px, náhled v mřížce 600 až 800 px.',
      },
      {
        q: 'Jaký formát obrázku je nejlepší pro web?',
        a: 'Na fotky WebP nebo AVIF, které jsou při stejné kvalitě menší než JPEG. Loga a ikony patří do SVG. Snímky obrazovky a grafiku s průhledností uložte do PNG nebo bezeztrátového WebP.',
      },
      {
        q: 'Kolik kB může mít obrázek na webu?',
        a: 'Fotka přes celou šířku stránky do 300 až 350 kB, obrázek v textu do 150 kB, náhled v mřížce do 80 kB. Celá stránka by s obrázky neměla přesáhnout zhruba 1 až 2 MB.',
      },
      {
        q: 'Jaký rozměr má obrázek pro sdílení na Facebooku?',
        a: 'Náhled odkazu (og:image) se dělá v rozměru 1200 × 630 px. Důležitý obsah dejte doprostřed, některé sítě a aplikace okraje ořezávají.',
      },
      {
        q: 'Záleží u obrázků pro web na DPI?',
        a: 'Ne. Prohlížeč počítá jen pixely. Obrázek 1600 px široký vypadá stejně s údajem 72 i 300 DPI. DPI rozhoduje až při tisku.',
      },
    ],
  },
  {
    slug: 'velikost-qr-kodu',
    title: 'Velikost QR kódu pro tisk: jak malý může být na vizitce, letáku i plakátu',
    short: 'Velikost QR kódu',
    description:
      'Nejmenší QR kód pro tisk má 2 × 2 cm, větší podle pravidla vzdálenost / 10. Velikost pro vizitku, leták, plakát i výlohu, ochranná zóna, barvy, logo uprostřed a kalkulačka podle délky odkazu.',
    lead: 'Na vizitce stačí 2 × 2 cm, plakát ve výloze potřebuje 20 cm. Jak velký QR kód tisknout, proč záleží na délce odkazu a co ho spolehlivě rozbije.',
    service: 'tiskoviny',
    published: '2026-11-19',
    minutes: 6,
    imageAlt: 'Ruka drží telefon a skenuje QR kód na plakátu s oranžovými a tyrkysovými tvary na stěně kavárny',
    faq: [
      {
        q: 'Jaká je minimální velikost QR kódu?',
        a: 'Pro tisk zhruba 2 × 2 cm bez ochranné zóny, a to jen s krátkým odkazem. Dlouhý odkaz udělá kód hustší a ten pak musí být větší, aby měl každý čtvereček aspoň 0,5 mm.',
      },
      {
        q: 'Jak velký QR kód na vizitku?',
        a: 'Na vizitku 2 až 2,5 cm. Vizitka se skenuje z 20 až 30 cm, takže větší kód není potřeba. Použijte co nejkratší odkaz.',
      },
      {
        q: 'Jak velký QR kód na plakát?',
        a: 'Strana kódu má být aspoň desetina vzdálenosti, ze které se skenuje. Plakát na nástěnce, ke kterému lidé přijdou na metr, potřebuje kód 10 cm, plakát ve výloze čtený ze dvou metrů 20 cm.',
      },
      {
        q: 'Jak velká má být ochranná zóna kolem QR kódu?',
        a: 'Okraj o šířce čtyř čtverečků kódu na každé straně. U malého kódu je to 3 až 4 mm. V té zóně nesmí být text ani grafika.',
      },
      {
        q: 'Může být QR kód barevný?',
        a: 'Ano, pokud jsou čtverečky tmavé a podklad světlý s dostatečným kontrastem. Tmavě modrá nebo hnědá fungují, žlutá a pastelové barvy ne.',
      },
    ],
  },
  {
    slug: 'velikost-pisma',
    title: 'Velikost písma v tisku: kolik bodů na vizitku, leták, knihu i plakát',
    short: 'Velikost písma',
    description:
      'Běžný text v tisku má 9–12 bodů, kontakty na vizitce 7–9 bodů. Kolik milimetrů má bod, tabulka velikostí písma pro tiskoviny, proč 10 bodů nevypadá všude stejně a kalkulačka podle vzdálenosti čtení.',
    lead: 'Leták a kniha se sází v 9 až 12 bodech, kontakty na vizitce v 7 až 9. Kolik to je milimetrů, proč stejná velikost vypadá v různých písmech jinak a jak velký nadpis potřebuje plakát.',
    service: 'dtp',
    published: '2026-11-19',
    minutes: 6,
    imageAlt: 'Dřevěné tiskařské typy seřazené od největšího po nejmenší na lněném ubrusu, vedle oranžový váleček a plechovka tyrkysové barvy',
    faq: [
      {
        q: 'Jaká je běžná velikost písma v tisku?',
        a: 'Pro souvislý text 9 až 12 bodů. Knihy se obvykle sází v 10 až 12 bodech, letáky a katalogy v 9 až 11 bodech.',
      },
      {
        q: 'Kolik milimetrů má 12 bodů?',
        a: 'Jeden bod má 0,353 mm, 12 bodů tedy 4,23 mm. To je ale výška kuželky. Velké písmeno je vysoké asi 70 % z toho, zhruba 3 mm.',
      },
      {
        q: 'Jaká je nejmenší čitelná velikost písma?',
        a: 'V tisku asi 6 bodů pro drobné písmo, jako jsou obchodní podmínky. Text, který mají lidé opravdu číst, by neměl mít méně než 8 bodů, kontakty na vizitce aspoň 7.',
      },
      {
        q: 'Jak velké písmo na vizitku?',
        a: 'Jméno 9 až 12 bodů, kontakty a ostatní text 7 až 9 bodů. U písma s nízkými malými písmeny volte horní hranici.',
      },
      {
        q: 'Jak velké písmo na plakát?',
        a: 'Záleží na vzdálenosti. Pro pohodlné čtení má být velké písmeno vysoké asi 1/120 vzdálenosti, nadpis asi trojnásobek. Plakát A3 čtený z metru potřebuje text aspoň 14 bodů a nadpis kolem 100 bodů.',
      },
    ],
  },
  {
    slug: 'rozmery-roll-upu',
    title: 'Rozměry roll-upu: 85 × 200, 100 × 200 i 120 × 200 cm a jak připravit grafiku',
    short: 'Rozměry roll-upu',
    description:
      'Nejběžnější roll-up má 85 × 200 cm. Rozměry roll-upů, tisková data s přesahem do kazety, rozlišení v pixelech, kam dát logo a hlavní sdělení, jak velké písmo a plánovač v měřítku.',
    lead: 'Nejběžnější roll-up má 85 × 200 cm, širší 100 nebo 120 × 200 cm. Jaký rozměr dat chce tiskárna, kterou část grafiky nikdo neuvidí a kam dát logo, aby bylo vidět i přes stůl.',
    service: 'tiskoviny',
    published: '2026-11-19',
    minutes: 6,
    imageAlt: 'Dva roll-upy s oranžovými a tyrkysovými geometrickými tvary ve světlém foyer konferenčního centra',
    faq: [
      {
        q: 'Jaký je nejběžnější rozměr roll-upu?',
        a: '85 × 200 cm (šířka × výška viditelné grafiky). Dál se běžně prodávají šířky 60, 80, 100, 120 a 150 cm.',
      },
      {
        q: 'Jaký rozměr mají tisková data roll-upu?',
        a: 'Záleží na tiskárně. K viditelným 850 × 2000 mm se často přidává 5 až 15 cm přesahu do kazety a případně spadávka. Vždy si stáhněte šablonu tiskárny, u které tisknete.',
      },
      {
        q: 'V jakém rozlišení připravit grafiku na roll-up?',
        a: 'V měřítku 1 : 1, fotky v rozlišení 100 až 150 DPI ve finální velikosti. Roll-up 85 × 200 cm má při 150 DPI 5020 × 11 811 px.',
      },
      {
        q: 'Kam umístit logo na roll-upu?',
        a: 'Do horní třetiny, zhruba 140 až 200 cm nad zemí. Tam je výška očí a logo nezakryje stůl ani lidé. K hornímu okraji ale nechte pár centimetrů kvůli liště.',
      },
      {
        q: 'Jak velké písmo na roll-up?',
        a: 'Nadpis 200 až 300 bodů, text 36 až 60 bodů, web a telefon aspoň 48 bodů. Text pod 30 bodů se z dálky skoro nečte.',
      },
    ],
  },
  {
    slug: 'a4-v-pixelech',
    title: 'A4 v pixelech: kolik px má A4, A3 a A5 při 300, 150, 96 a 72 DPI',
    short: 'A4 v pixelech',
    description:
      'A4 má při 300 DPI 2480 × 3508 px, ve Wordu a Canvě 794 × 1123 px. Rozměry A3, A4, A5 a A6 v pixelech, A4 se spadávkou, poměr stran a převodník formátu na pixely.',
    lead: 'Pro tisk 2480 × 3508 px, ve Wordu a Canvě 794 × 1123 px. Kolik pixelů má A4, A3 a A5 při různém rozlišení a kterou hodnotu kdy použít.',
    service: 'tiskoviny',
    published: '2026-10-20',
    minutes: 5,
    imageAlt: 'Vytištěný list A4 s oranžovo-tyrkysovou grafikou vedle monitoru, na kterém je stejný motiv přiblížený až na jednotlivé pixely',
    faq: [
      {
        q: 'Kolik pixelů má A4?',
        a: 'Při 300 DPI, které se používá pro tisk, má A4 (210 × 297 mm) 2480 × 3508 px. Při 150 DPI 1240 × 1754 px, při 96 DPI (Word, Canva, prohlížeč) 794 × 1123 px a při 72 DPI 595 × 842 px.',
      },
      {
        q: 'Kolik pixelů má A3?',
        a: 'A3 (297 × 420 mm) má při 300 DPI 3508 × 4961 px a při 150 DPI 1754 × 2480 px.',
      },
      {
        q: 'Kolik pixelů má A5?',
        a: 'A5 (148 × 210 mm) má při 300 DPI 1748 × 2480 px a při 150 DPI 874 × 1240 px.',
      },
      {
        q: 'Jaký poměr stran má A4?',
        a: 'A4 má poměr stran 1 : √2, tedy přibližně 1 : 1,414. Stejný poměr mají všechny formáty řady A, proto se dají zmenšovat a zvětšovat bez ořezu.',
      },
      {
        q: 'Kolik megapixelů potřebuje fotka na tisk A4?',
        a: 'Zhruba 8,7 megapixelu (2480 × 3508 px) pro tisk při 300 DPI. Běžná fotka z telefonu s 12 megapixely stačí s rezervou.',
      },
    ],
  },
  {
    slug: 'rozmery-obalek',
    title: 'Rozměry obálek: C4, C5, C6, DL a B4 a co se do které vejde',
    short: 'Rozměry obálek',
    description:
      'Rozměry obálek C4, C5, C6, DL, C6/5, B4, B5 a B6 v mm. Obálka DL 110 × 220 mm, okénko, zavírání a potisk. S výběrem obálky podle toho, co posíláte.',
    lead: 'Obálka DL má 110 × 220 mm, C5 162 × 229 mm, C4 229 × 324 mm. Tabulka rozměrů, co se do které obálky vejde a na co myslet u okénka a potisku.',
    service: 'tiskoviny',
    published: '2026-10-20',
    minutes: 5,
    imageAlt: 'Obálky různých velikostí srovnané na stole od velké obálky na A4 po dlouhou obálku DL s okénkem, vedle přeložený dopis a pohlednice',
    faq: [
      {
        q: 'Jaký rozměr má obálka DL?',
        a: 'Obálka DL měří 110 × 220 mm. Vejde se do ní list A4 přeložený na třetiny nebo leták DL 99 × 210 mm.',
      },
      {
        q: 'Jakou obálku na A4?',
        a: 'Na nepřeložené A4 obálku C4 (229 × 324 mm), na silnější obsah B4 (250 × 353 mm). A4 přeložené napůl se vejde do C5, přeložené na třetiny do DL.',
      },
      {
        q: 'Jaký rozměr má obálka C5 a C6?',
        a: 'C5 měří 162 × 229 mm a je na A5 nebo A4 přeložené napůl. C6 měří 114 × 162 mm a je na A6, například pohlednice.',
      },
      {
        q: 'Jaký je rozdíl mezi obálkou DL a letákem DL?',
        a: 'Obálka DL má 110 × 220 mm, leták DL 99 × 210 mm. Leták je menší, aby se do obálky vešel. Data letáku proto připravujte na 99 × 210 mm.',
      },
    ],
  },
  {
    slug: 'formaty-b',
    title: 'Formáty B: rozměry B1, B2, B5 a B6 a k čemu se používají',
    short: 'Formáty B',
    description:
      'Rozměry formátů B0–B6 v mm a pixelech. B5 176 × 250 mm, B1 707 × 1000 mm, plakáty 50 × 70 a 70 × 100 cm, rozdíl mezi ISO a japonským B5 (JIS) a porovnání s řadou A v měřítku.',
    lead: 'B5 má 176 × 250 mm, B1 707 × 1000 mm. Rozměry řady B, k čemu se používá, proč se liší B5 ve Wordu a porovnání s formáty A v měřítku.',
    service: 'tiskoviny',
    published: '2026-10-20',
    minutes: 5,
    imageAlt: 'Velký plakát s oranžovým a tyrkysovým abstraktním motivem zavěšený na bílé stěně ateliéru, pod ním menší plakát a srolované plakáty v koši',
    faq: [
      {
        q: 'Jaký rozměr má formát B5?',
        a: 'Mezinárodní B5 měří 176 × 250 mm, je tedy mezi A5 a A4. Japonský B5 (JIS), který nabízí Word, má 182 × 257 mm.',
      },
      {
        q: 'Jaký rozměr má B1?',
        a: 'B1 měří 707 × 1000 mm. V praxi se plakáty a rámy prodávají v zaokrouhleném rozměru 70 × 100 cm.',
      },
      {
        q: 'Jaký rozměr má B6?',
        a: 'B6 měří 125 × 176 mm. Používá se u menších knih, bloků a obálek.',
      },
      {
        q: 'Jaký je rozdíl mezi formáty A a B?',
        a: 'Obě řady mají stejný poměr stran 1 : √2. Formáty B jsou větší: každý leží velikostí mezi dvěma sousedními formáty A, například B4 mezi A4 a A3.',
      },
    ],
  },
  {
    slug: 'zadani-pro-grafika',
    title: 'Zadání pro grafika: co připravit, aby logo nebo leták vyšly napoprvé',
    short: 'Zadání pro grafika',
    description:
      'Jak napsat zadání pro grafika na logo, vizitky, leták nebo web. Co do zadání patří, jak popsat, co se vám líbí, časté chyby a průvodce, který zadání složí za vás.',
    lead: 'Grafik ví jen to, co mu napíšete. Co do zadání patří, jak popsat, co se vám líbí, a průvodce, ze kterého vypadne hotový text pro poptávku.',
    service: 'grafika',
    published: '2026-10-09',
    minutes: 7,
    imageAlt: 'Pracovní stůl grafika: vytištěné zadání se zaškrtanými body, skicák se skicami log, vějíř korálových a tyrkysových vzorků barev a káva',
    faq: [
      {
        q: 'Co má obsahovat zadání pro grafika?',
        a: 'Co přesně potřebujete a kde se to použije, kdo jste a pro koho výsledek je, jaký dojem má dělat, ukázky toho, co se vám líbí i nelíbí, dostupné podklady (logo, texty, fotky), termín a rozpočet.',
      },
      {
        q: 'Musím mít v zadání rozpočet?',
        a: 'Přesné číslo ne, ale i rozpětí pomůže. Grafik pak navrhne řešení, které do rozpočtu vejde, místo aby začínal od nejdražší varianty.',
      },
      {
        q: 'Co když nevím, co chci?',
        a: 'Napište, co víte, a přidejte pár ukázek, které se vám líbí, i z jiných oborů. Zbytek se doladí v rozhovoru. Pomůže i seznam toho, co nechcete.',
      },
      {
        q: 'Jaké podklady poslat k zadání na tiskoviny?',
        a: 'Hotové texty, logo ve vektoru (SVG, PDF nebo AI), fotky v plném rozlišení, rozměr, počet stran, náklad a případně technické požadavky tiskárny.',
      },
    ],
  },
  {
    slug: 'typograficke-chyby',
    title: 'Česká typografie: nejčastější chyby v textech a jak je opravit',
    short: 'Typografické chyby',
    description:
      'Pomlčka, nebo spojovník? České uvozovky, mezery v datu a číslech, procenta, nezlomitelná mezera. Přehled nejčastějších typografických chyb a kontrola, která je v textu opraví.',
    lead: 'Spojovník místo pomlčky, anglické uvozovky, „1.500,- Kč“. Přehled chyb, které na letáku nebo webu působí neuspořádaně, a kontrola, která je v textu opraví.',
    service: 'dtp',
    published: '2026-10-09',
    minutes: 7,
    imageAlt: 'Korektura knižní dvoustrany s modrými korekturními značkami na okrajích, na textu stojí typografická lupa a vedle leží tužka a kovové literky',
    faq: [
      {
        q: 'Jaký je rozdíl mezi pomlčkou a spojovníkem?',
        a: 'Spojovník (-) je krátký a patří dovnitř slov, například e-mail. Pomlčka (–) je delší a píše se ve větě s mezerami a v rozsazích bez mezer, například 9–17 h.',
      },
      {
        q: 'Píše se 20 % s mezerou, nebo bez?',
        a: 'Obojí je správně, ale znamená něco jiného. 20 % s mezerou je dvacet procent, 20% bez mezery je dvacetiprocentní. Správně je tedy „sleva 20 %“ i „20% sleva“.',
      },
      {
        q: 'Jak se správně píše datum?',
        a: 'S mezerami za tečkami: 12. 10. 2026. Mezery by měly být nezlomitelné, aby se datum nerozdělilo na dva řádky.',
      },
      {
        q: 'Jak napsat české uvozovky na klávesnici?',
        a: 'Na Windows Alt + 0132 pro „ a Alt + 0147 pro “. Word je při nastavené češtině vkládá automaticky.',
      },
    ],
  },
  {
    slug: 'web-pro-zivnostnika',
    title: 'Co musí mít web živnostníka a malé firmy: povinné údaje, GDPR a cookies',
    short: 'Web pro živnostníka',
    description:
      'Povinné údaje na webu podle § 435 občanského zákoníku, GDPR u kontaktního formuláře, cookie lišta, přístupnost e-shopů a co na webu hledají zákazníci. S kontrolním seznamem k odškrtání.',
    lead: 'IČO v patičce, informace k formuláři, cookie lišta s tlačítkem Odmítnout. Co web malé firmy musí mít ze zákona, co potřebuje kvůli zákazníkům a kontrolní seznam k odškrtání.',
    service: 'webdesign',
    published: '2026-10-09',
    minutes: 8,
    imageAlt: 'Pult řemeslné pekárny s notebookem a telefonem, na obou jednoduchý web pekárny s fotkou chleba a mátovými tlačítky',
    faq: [
      {
        q: 'Jaké údaje musí být na webu živnostníka?',
        a: 'Jméno a příjmení, sídlo (místo podnikání), IČO a údaj o zápisu v živnostenském rejstříku. U firmy v obchodním rejstříku i soud, oddíl a vložka. Vyplývá to z § 435 občanského zákoníku.',
      },
      {
        q: 'Musí být na webu DIČ?',
        a: 'Ne. Občanský zákoník DIČ mezi povinnými údaji na webu neuvádí. Povinné je hlavně na daňových dokladech plátců DPH.',
      },
      {
        q: 'Potřebuji cookie lištu?',
        a: 'Jen pokud web používá cookies, které nejsou technicky nezbytné, typicky Google Analytics nebo reklamní pixely. Ty se smí spustit až po souhlasu a odmítnout musí jít stejně snadno jako přijmout.',
      },
      {
        q: 'Týká se zákon o přístupnosti i mého webu?',
        a: 'Zákon č. 424/2023 Sb. se od 28. 6. 2025 týká hlavně e-shopů a dalších služeb pro spotřebitele. Mikropodniky s méně než 10 zaměstnanci a obratem nebo bilanční sumou do 2 milionů eur mají u služeb výjimku.',
      },
    ],
  },
  {
    slug: 'graficke-programy',
    title: 'Grafické programy 2026: co je zdarma, co se vyplatí platit a co umí AI',
    short: 'Grafické programy',
    description:
      'Srovnání grafických programů 2026: Adobe Creative Cloud, Affinity zdarma, Canva, Figma, CorelDRAW, GIMP, Inkscape, Photopea a další. Ceny, AI funkce a interaktivní průvodce výběrem.',
    lead: 'Photoshop, nebo Affinity zdarma? Canva, nebo Figma? Srovnání placených a bezplatných programů včetně AI funkcí a průvodce, který vám vybere ten pravý.',
    service: 'grafika',
    published: '2026-10-05',
    minutes: 8,
    imageAlt: 'Pracovní stůl grafika s notebookem a tabletem, na obou rozpracovaný korálový design, vedle pero a vzorník barev',
    faq: [
      {
        q: 'Jaký grafický program je zdarma?',
        a: 'Nejlepší profesionální program zdarma je dnes Affinity, který spojuje úpravu fotek, vektory i sazbu. Zdarma jsou také Canva (základní verze), GIMP na fotky, Inkscape na vektory, Krita na kreslení a Photopea v prohlížeči.',
      },
      {
        q: 'Je Affinity opravdu zdarma?',
        a: 'Ano. Od podzimu 2025 je Affinity od Canvy zdarma pro Windows i Mac, včetně profesionálních funkcí. Platí se jen za AI nástroje, které jsou součástí předplatného Canva Pro.',
      },
      {
        q: 'Vyplatí se Adobe Creative Cloud Pro, nebo stačí Standard?',
        a: 'Standard obsahuje všechny desktopové aplikace a 25 AI kreditů měsíčně, což na občasné použití stačí. Pro se 4 000 kredity se vyplatí, když generativní AI používáte denně nebo pracujete i s videem.',
      },
      {
        q: 'Jaká je nejlepší alternativa k Photoshopu zdarma?',
        a: 'Pro většinu lidí Affinity. Kdo potřebuje jen rychlou úpravu v prohlížeči, sáhne po Photopee, která otevře i soubory PSD. GIMP je zdarma a open source.',
      },
    ],
  },
  {
    slug: 'gramaz-papiru',
    title: 'Gramáž papíru: jaký papír na vizitky, letáky, plakáty i knihy',
    short: 'Gramáž papíru',
    description:
      'Co znamená gramáž papíru, jakou gramáž zvolit na vizitky, letáky, brožury, plakáty a knihy a jaký je rozdíl mezi křídovým, ofsetovým a recyklovaným papírem. Přehledná tabulka a tipy z praxe.',
    lead: '80, 135, nebo 350 g/m²? Lesk, nebo mat? Tabulka gramáží pro běžné tiskoviny a vysvětlení, proč těžší papír není vždycky lepší.',
    service: 'tiskoviny',
    published: '2026-10-03',
    minutes: 6,
    imageAlt: 'Vějíř vzorků papírů různých barev a povrchů, stohy kartonů a vizitek různé tloušťky a kuchyňská váha s listem papíru',
    faq: [
      {
        q: 'Co znamená gramáž papíru?',
        a: 'Hmotnost jednoho metru čtverečního papíru v gramech (g/m²). Běžný kancelářský papír má 80 g/m², list A4 tedy váží asi 5 gramů.',
      },
      {
        q: 'Jakou gramáž zvolit na leták?',
        a: 'Nejčastěji 115–170 g/m² na křídovém papíře. 135 g/m² je univerzální volba, 170 g/m² působí pevněji a hodí se pro letáky, které mají vydržet. Skládané letáky od 170 g/m² je potřeba bigovat.',
      },
      {
        q: 'Jakou gramáž mají vizitky?',
        a: 'Standard je 300–350 g/m². Od 400 g/m² působí vizitka luxusně a pevně, silnější papíry se často i lepí ze dvou vrstev.',
      },
      {
        q: 'Je vyšší gramáž vždycky lepší?',
        a: 'Ne. Těžší papír je dražší, zvyšuje poštovné a hůř se skládá. Gramáž volte podle účelu tiskoviny a toho, jak dlouho má vydržet.',
      },
    ],
  },
  {
    slug: 'formaty-papiru',
    title: 'Formáty papíru A4, A5, DL a další: rozměry v mm i pixelech',
    short: 'Formáty papíru',
    description:
      'Rozměry formátů papíru A0–A8, B0–B6 a obálek C a DL v mm i pixelech. Formát DL 99 × 210 mm, skládačka A4 do DL (do Z i do C) s interaktivní ukázkou a výkresem.',
    lead: 'Kolik milimetrů má A5, kolik pixelů má A4 a jaké rozměry má DL leták, obálka i skládačka. Všechno v tabulkách, skládání DL si můžete vyzkoušet.',
    service: 'tiskoviny',
    published: '2026-10-02',
    updated: '2026-10-20',
    minutes: 4,
    imageAlt: 'Listy papíru od A3 po A7 seřazené podle velikosti, vedle ocelové pravítko a tužka',
    faq: [
      {
        q: 'Kolik pixelů má A4?',
        a: 'Pro kvalitní tisk při 300 DPI má A4 (210 × 297 mm) rozměr 2480 × 3508 px. Při 150 DPI je to 1240 × 1754 px a při 72 DPI 595 × 842 px.',
      },
      {
        q: 'Jaký je rozměr A5?',
        a: 'A5 měří 148 × 210 mm, tedy přesně polovinu A4. Pro tisk při 300 DPI odpovídá 1748 × 2480 px.',
      },
      {
        q: 'Jaký rozměr má formát DL?',
        a: 'Leták, pozvánka nebo menu ve formátu DL má 99 × 210 mm, tedy třetinu A4. Obálka DL má 110 × 220 mm. Data letáku DL se spadávkou 3 mm mají 105 × 216 mm.',
      },
      {
        q: 'Co znamená zkratka DL?',
        a: 'DL pochází z německého DIN lang, „dlouhý DIN“. Původně šlo o obálku na list A4 přeložený na třetiny, dnes se tak označují i letáky 99 × 210 mm.',
      },
      {
        q: 'Kolik pixelů má formát DL?',
        a: 'Při 300 DPI má DL (99 × 210 mm) rozměr 1169 × 2480 px, se spadávkou 3 mm 1240 × 2551 px.',
      },
      {
        q: 'Jaké rozměry mají díly skládačky A4 do DL?',
        a: 'Při skládání do Z (leporelo) má každý díl 99 mm. Při skládání do C (role) mají díly 100, 100 a 97 mm. Užší díl se zasouvá dovnitř, jinak by se leták v lomu vlnil.',
      },
    ],
  },
  {
    slug: 'prevod-px-na-mm',
    title: 'Převod pixelů na milimetry a zpět: kalkulačka px / mm s DPI',
    short: 'Převod px na mm',
    description:
      'Online kalkulačka pro převod pixelů na milimetry, centimetry a palce a zpět. Zjistěte, kolik pixelů potřebujete pro tisk při 300 DPI a jak velký obrázek se dá kvalitně vytisknout.',
    lead: 'Zadejte rozměr v pixelech nebo milimetrech a hned uvidíte, jak velký bude v tisku. Pod kalkulačkou vysvětluji, co znamená DPI a kolik ho opravdu potřebujete.',
    service: 'tiskoviny',
    published: '2026-10-02',
    minutes: 4,
    imageAlt: 'Notebook s rozpixelovaným kruhem a vedle stejný kruh ostře vytištěný na papíře pod lupou',
    faq: [
      {
        q: 'Kolik pixelů je 1 mm?',
        a: 'Záleží na rozlišení. Při 300 DPI je 1 mm přibližně 11,8 px, při 150 DPI asi 5,9 px a při 72 DPI asi 2,8 px. Obecně platí px = mm ÷ 25,4 × DPI.',
      },
      {
        q: 'Jaké rozlišení potřebuji pro tisk?',
        a: 'Pro letáky, vizitky, brožury a knihy 300 DPI ve výsledné velikosti. Velké plakáty, na které se díváte z dálky, stačí kolem 150 DPI, billboardy i méně.',
      },
      {
        q: 'Zlepší se fotka, když jí v Photoshopu zvýším DPI?',
        a: 'Ne. Pokud přidáte pixely převzorkováním, program si je jen dopočítá a ostrost nepřibude. Změna DPI bez převzorkování jen určí, jak velký bude obrázek v tisku.',
      },
    ],
  },
  {
    slug: 'rozmer-vizitky',
    title: 'Rozměr vizitky: 90 × 50 nebo 85 × 55 mm? Jak připravit data pro tisk',
    short: 'Rozměr vizitky',
    description:
      'Jaký je standardní rozměr vizitky v Česku, jak velká data poslat do tiskárny se spadávkou, kolik pixelů má vizitka při 300 DPI a jaký papír vybrat.',
    lead: 'Vizitka je malá, ale chyb se na ní dá udělat hodně. Shrnul jsem rozměry, spadávku, bezpečný okraj i výběr papíru.',
    service: 'tiskoviny',
    published: '2026-10-02',
    minutes: 5,
    imageAlt: 'Stoh vizitek s oranžovou ořízkou a vizitka přeměřená ocelovým pravítkem na řezací podložce',
    faq: [
      {
        q: 'Jaký je standardní rozměr vizitky?',
        a: 'V Česku je nejběžnější 90 × 50 mm. Často se tiskne také 85 × 55 mm (evropský rozměr) a 85 × 54 mm, tedy velikost platební karty.',
      },
      {
        q: 'Jak velká data poslat do tiskárny?',
        a: 'K čistému formátu přidejte spadávku, u vizitek obvykle 2 nebo 3 mm na každou stranu. Vizitka 90 × 50 mm má pak data 94 × 54 mm, nebo 96 × 56 mm. Přesnou hodnotu si ověřte u tiskárny.',
      },
      {
        q: 'Kolik pixelů má vizitka?',
        a: 'Vizitka 90 × 50 mm má při 300 DPI 1063 × 591 px. Se spadávkou 2 mm (94 × 54 mm) je to 1110 × 638 px.',
      },
    ],
  },
  {
    slug: 'spadavka',
    title: 'Spadávka: co to je a jak ji nastavit (InDesign, Illustrator, Canva, Word)',
    short: 'Spadávka',
    description:
      'Co je spadávka v tisku, proč je potřeba, jak velkou ji nastavit (obvykle 3 mm) a kde ji najdete v InDesignu, Illustratoru, Affinity, Canvě i ve Wordu.',
    lead: 'Bílé proužky na okraji vytištěného letáku mají skoro vždy stejnou příčinu: chybí spadávka. Ukážu, co to je a jak ji nastavit.',
    service: 'tiskoviny',
    published: '2026-10-02',
    minutes: 5,
    imageAlt: 'Tiskový arch s oranžovými letáky, ořezovými značkami a spadávkou, vedle oříznutý leták a odřezky',
    faq: [
      {
        q: 'Jak velká má být spadávka?',
        a: 'Nejčastěji 3 mm na každou stranu. U vizitek tiskárny někdy chtějí 2 mm, u velkých formátů a knižních obálek i 5 mm a víc. Vždy rozhodují technické podmínky konkrétní tiskárny.',
      },
      {
        q: 'Potřebuji spadávku, když má leták bílé okraje?',
        a: 'Pokud nic nesahá až k okraji, spadávka se nevyužije, ale většina tiskáren ji v datech chce i tak. Nastavte ji, nic nezkazíte.',
      },
      {
        q: 'Jaký je rozdíl mezi spadávkou a bezpečným okrajem?',
        a: 'Spadávka je přesah za hranu formátu, který se odřízne. Bezpečný okraj je pruh uvnitř formátu (obvykle 3–5 mm), do kterého nedávejte texty ani loga, aby je řezačka neuřízla.',
      },
    ],
  },
  {
    slug: 'tiskova-data',
    title: 'Jak připravit tisková data: checklist PDF pro tiskárnu',
    short: 'Tisková data',
    description:
      'Kontrolní seznam pro přípravu tiskového PDF: formát a spadávka, CMYK, rozlišení 300 DPI, písma, černá barva, ořezové značky a PDF/X. Aby tiskárna data nevrátila.',
    lead: 'Deset bodů, které si projdu u každé zakázky, než data odešlu do tiskárny. Když je splníte, tiskárna nebude mít důvod data vracet.',
    service: 'dtp',
    published: '2026-10-02',
    minutes: 6,
    imageAlt: 'Monitor se sazbou dvoustrany a vytištěný nátisk s ořezovými značkami a barevnou škálou, vedle lupa a vzorník',
    faq: [
      {
        q: 'V jakém formátu poslat data do tiskárny?',
        a: 'Nejbezpečnější je tiskové PDF, ideálně ve standardu PDF/X-1a nebo PDF/X-4, se spadávkou, vloženými písmy a barvami v CMYK.',
      },
      {
        q: 'Můžu poslat do tiskárny JPG nebo PNG?',
        a: 'U jednoduchých tiskovin to někdy jde, ale přicházíte o ostré texty a kontrolu nad barvami. PDF z grafického programu je vždy lepší volba.',
      },
      {
        q: 'Co je PDF/X?',
        a: 'Norma pro výměnu tiskových dat. Zaručuje, že PDF obsahuje všechno potřebné (písma, obrázky, barevný profil) a nic, co by tisku vadilo.',
      },
    ],
  },
  {
    slug: 'rgb-vs-cmyk',
    title: 'RGB vs. CMYK: proč tisk vypadá jinak než na monitoru',
    short: 'RGB vs. CMYK',
    description:
      'Rozdíl mezi barevnými prostory RGB a CMYK jednoduše. Proč jsou vytištěné barvy bledší než na obrazovce, kdy použít který režim a jak se vyhnout zklamání z tisku.',
    lead: 'Na monitoru zářivě tyrkysová, z tiskárny šedivě modrá. Proč se to děje a jak to ohlídat ještě před tiskem.',
    service: 'tiskoviny',
    published: '2026-10-02',
    minutes: 5,
    imageAlt: 'Tablet se zářivou barevnou grafikou vedle stejného motivu vytištěného na papíře, vzorník a kelímky s barvami CMYK',
    faq: [
      {
        q: 'Mám logo navrhovat v RGB, nebo v CMYK?',
        a: 'Logo by mělo mít definované obě verze, ideálně ještě přímou barvu Pantone. RGB se používá pro web a sociální sítě, CMYK pro běžný tisk.',
      },
      {
        q: 'Převede tiskárna RGB do CMYK sama?',
        a: 'Většinou ano, ale automaticky a bez vaší kontroly. Výsledek pak může být jiný, než čekáte. Lepší je převést data předem a zkontrolovat je.',
      },
      {
        q: 'Proč je černá v tisku šedivá?',
        a: 'Černá jen ze 100 % K je na velkých plochách mírně šedá. Pro sytější plochy se používá takzvaná bohatá černá s příměsí dalších barev. Malý text ale nechte jen ve 100 % K.',
      },
    ],
  },
  {
    slug: 'formaty-loga',
    title: 'Formáty loga: SVG, PDF, EPS, PNG nebo JPG? Kdy použít který',
    short: 'Formáty loga',
    description:
      'Jaké formáty loga byste měli dostat od grafika a kdy který použít: vektorové SVG, PDF a EPS pro tisk a web, PNG s průhledností pro dokumenty a sociální sítě.',
    lead: 'Grafik vám pošle složku s deseti soubory a vy nevíte, který dát do Wordu, který na web a který do tiskárny. Tady je přehled.',
    service: 'grafika',
    published: '2026-10-02',
    minutes: 4,
    imageAlt: 'Stejné korálové logo na plakátu, vizitce, mobilu, vyšívané nášivce a jako vektor v grafickém programu',
    faq: [
      {
        q: 'Jaký formát loga poslat do tiskárny?',
        a: 'Vektorový: PDF, SVG, EPS nebo AI. Vektor se dá zvětšit na jakoukoli velikost bez ztráty kvality, od vizitky po billboard.',
      },
      {
        q: 'Jaký formát loga dát na web?',
        a: 'Ideálně SVG, které je ostré na každém displeji a má malou velikost. Kde SVG nejde nahrát, použijte PNG s průhledným pozadím.',
      },
      {
        q: 'Mám logo jen jako JPG. Dá se to napravit?',
        a: 'Ano, logo se dá překreslit do vektoru. Výsledkem je ostré logo ve všech formátech, které se hodí pro tisk i web.',
      },
    ],
  },
];

export const articleImage = (slug: string) => `/poradna/${slug}.webp`;

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
