import type { ComponentType } from 'react';
import FormatyPapiru from './formaty-papiru';
import PrevodPxNaMm from './prevod-px-na-mm';
import RozmerVizitky from './rozmer-vizitky';
import Spadavka from './spadavka';
import TiskovaData from './tiskova-data';
import RgbVsCmyk from './rgb-vs-cmyk';
import FormatyLoga from './formaty-loga';
import GramazPapiru from './gramaz-papiru';
import GrafickeProgramy from './graficke-programy';
import ZadaniProGrafika from './zadani-pro-grafika';
import TypografickeChyby from './typograficke-chyby';
import WebProZivnostnika from './web-pro-zivnostnika';
import A4VPixelech from './a4-v-pixelech';
import RozmeryObalek from './rozmery-obalek';
import FormatyB from './formaty-b';
import VelikostQrKodu from './velikost-qr-kodu';
import VelikostPisma from './velikost-pisma';
import RozmeryRollUpu from './rozmery-roll-upu';
import AiVeFirme from './ai-ve-firme';
import VazbaBrozury from './vazba-brozury';
import VelikostObrazkuProWeb from './velikost-obrazku-pro-web';
import JakPsatPrompty from './jak-psat-prompty';
import CoNevkladatDoAi from './co-nevkladat-do-ai';
import AutomatizaceSAi from './automatizace-s-ai';
import FiremniAiAsistent from './firemni-ai-asistent';
import BezpecnostAiVeFirme from './bezpecnost-ai-ve-firme';
import JakZadavatUkolyAi from './jak-zadavat-ukoly-ai';
import SkillyAMdSoubory from './skilly-a-md-soubory';
import WebProAiAgenty from './web-pro-ai-agenty';

// Těla článků podle slugu (metadata jsou v ../articles.ts)
export const BODIES: Record<string, ComponentType> = {
  'formaty-papiru': FormatyPapiru,
  'prevod-px-na-mm': PrevodPxNaMm,
  'rozmer-vizitky': RozmerVizitky,
  spadavka: Spadavka,
  'tiskova-data': TiskovaData,
  'rgb-vs-cmyk': RgbVsCmyk,
  'formaty-loga': FormatyLoga,
  'gramaz-papiru': GramazPapiru,
  'graficke-programy': GrafickeProgramy,
  'zadani-pro-grafika': ZadaniProGrafika,
  'typograficke-chyby': TypografickeChyby,
  'web-pro-zivnostnika': WebProZivnostnika,
  'a4-v-pixelech': A4VPixelech,
  'rozmery-obalek': RozmeryObalek,
  'formaty-b': FormatyB,
  'velikost-qr-kodu': VelikostQrKodu,
  'velikost-pisma': VelikostPisma,
  'rozmery-roll-upu': RozmeryRollUpu,
  'ai-ve-firme': AiVeFirme,
  'vazba-brozury': VazbaBrozury,
  'velikost-obrazku-pro-web': VelikostObrazkuProWeb,
  'jak-psat-prompty': JakPsatPrompty,
  'co-nevkladat-do-ai': CoNevkladatDoAi,
  'automatizace-s-ai': AutomatizaceSAi,
  'firemni-ai-asistent': FiremniAiAsistent,
  'bezpecnost-ai-ve-firme': BezpecnostAiVeFirme,
  'jak-zadavat-ukoly-ai': JakZadavatUkolyAi,
  'skilly-a-md-soubory': SkillyAMdSoubory,
  'web-pro-ai-agenty': WebProAiAgenty,
};
