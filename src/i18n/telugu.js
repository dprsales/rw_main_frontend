/** All the Telugu text of the pages. LangProvider loads it only when the site is read in Telugu. */
import { te } from './pages-te'
import servicesTe from './services-te'
import contentPagesTe from './content-pages-te'
import flowPagesTe from './flow-pages-te'
import partnerFormsTe from './partner-forms-te'
import coachCheckoutTe from './coach-checkout-te'

export default { ...te, ...servicesTe, ...contentPagesTe, ...flowPagesTe, ...partnerFormsTe, ...coachCheckoutTe }
