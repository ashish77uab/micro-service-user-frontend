import { useDispatch, useSelector } from "react-redux";
import {
  addOrUpdatePick,
  clearPicks,
  setPickType,
} from "../../../../redux/slices/matches.slice";
import { useMemo, useState } from "react";
import { createLineupConfiguration } from "../../../../redux/thunk/matches.thunks";
import { PLAY_TYPE_MAP } from "../../../../constants";

export function usePicks() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false)
  const picks = useSelector((s) => s.matches.selectedMatches);
  const { lineupConfiguration, lineupConfigurationLoading } = useSelector(s => s.matches)
  const { pickemPayouts } = useSelector((s) => s.matches);
  const { leagues } = useSelector((state) => state.leagues);
  const picksById = picks.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
  }, {});
  const addOrUpdate = ({ player, type, marketLeaguage, selectedOdd }) => {
    dispatch(
      addOrUpdatePick({
        ...player,
        id: player.id,
        name: player.name,
        oddMoreValue: player.oddMoreValue,
        type,
        marketLeaguage,
        selectedOdd,
      })
    );
  };
  const toggleType = (id, type) => dispatch(setPickType({ id, type }));
  const clear = () => dispatch(clearPicks());
  const canAddMorePicks = picks.length < (lineupConfiguration?.
    lineupConfigurations?.maxPlayers || Infinity);

  const pickemPayoutData = useMemo(() => {
    const picksCount = picks?.length;

    const config = pickemPayouts?.pickemConfiguration;

    if (!config || typeof config !== "object") return null;

    const payoutByPickCount = config[picksCount];

    return payoutByPickCount || null;
  }, [picks, pickemPayouts]);

  const getleagueId = (name) => {
    if (!leagues?.fantasyLeagues) return
    return leagues?.fantasyLeagues?.find(c => c.name === name)?.id
  }

  const onSubmitLineups = async (data) => {
    setLoading(true)
    const payload = {
      entryFee: data.entryFee,
      payoutMode: data.selectedPlay === 'power'
        ? 'POWER'
        : data.selectedPlay === 'flex'
          ? 'FLEX'
          : null,
      picks: picks.map(c => ({
        playerId: c.playerId,
        projection: c?.selectedOdd?.value,
        selection: c.type,
        fantasyPlayerOddsId: c.id,
        marketId: c.marketId,
        matchId: c.fantasyMatch.matchId,
        leagueId: getleagueId(c?.marketLeaguage),
        dp3: Object.values(c?.selectedOdd?.odds ?? {})?.[0]?.dp3
      }))
    }
    const res = await dispatch(createLineupConfiguration(payload))
    if (res) {
      setLoading(false)
    }
  }
  return {
    picks,
    picksById,
    addOrUpdatePick: addOrUpdate,
    toggleType,
    clearPicks: clear,
    pickemPayoutData,
    canAddMorePicks,
    lineupConfiguration: lineupConfiguration?.lineupConfigurations,
    onSubmitLineups,
    lineupConfigurationLoading,
    loading
  };
}
