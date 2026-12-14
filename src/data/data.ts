import { ThemaContent } from "../types/types";
import PcaNetwork from "./json/pca-network.json"
import PcaSecurity from "./json/pca-security.json"
import PcaCompute from "./json/pca-compute.json"
import PcaStorage from "./json/pca-storage.json"
import PcaData from "./json/pca-data.json"
import PcaAi from "./json/pca-ai.json"
import PcaHaDr from "./json/pca-ha-dr.json"
import PcaOps from "./json/pca-ops.json"
import PcaMigration from "./json/pca-migration.json"
import PcaDevops from "./json/pca-devops.json"
import PcaOther from "./json/pca-other.json"

const filterEmptyData = (thema: ThemaContent): ThemaContent => ({
  ...thema,
  data: thema.data.filter(item =>
    item.question.trim() !== "" &&
    item.answer.length > 0 &&
    item.answer.some(ans => ans.trim() !== "")
  )
});

export const themaList: Array<ThemaContent> = [
  PcaNetwork,
  PcaSecurity,
  PcaCompute,
  PcaStorage,
  PcaData,
  PcaAi,
  PcaHaDr,
  PcaOps,
  PcaMigration,
  PcaDevops,
  PcaOther
].map(filterEmptyData);
