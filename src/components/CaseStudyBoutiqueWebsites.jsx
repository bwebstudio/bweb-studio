import CaseStudyGroup from './CaseStudyGroup.jsx';
import { caseBoutiqueWebsites } from '../content/caseBoutiqueWebsites.js';

export default function CaseStudyBoutiqueWebsites() {
  return <CaseStudyGroup dataByLang={caseBoutiqueWebsites} titlePrefix="Boutique Websites" />;
}
