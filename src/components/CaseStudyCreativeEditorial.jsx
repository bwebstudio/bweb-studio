import CaseStudyGroup from './CaseStudyGroup.jsx';
import { caseCreativeEditorial } from '../content/caseCreativeEditorial.js';

export default function CaseStudyCreativeEditorial() {
  return <CaseStudyGroup dataByLang={caseCreativeEditorial} titlePrefix="Creative & Editorial Platforms" />;
}
