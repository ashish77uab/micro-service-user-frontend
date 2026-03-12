import general from "./general.slice";
import auth from "./auth.slice";
import matches from './matches.slice'
import leagues from './leagues.slice'
import transactions from './transactions.slice'
import promotons from './promotions.slice'
import respGambling from './responsibleGambling.slice'
import fantasy from './fantasy.slice'
const allReducers = {
  general,
  auth,
  matches,
  leagues,
  transactions,
  promotons,
  respGambling,
  fantasy
};

export default allReducers;
