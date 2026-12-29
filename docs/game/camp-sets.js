/* System: UI. Two mission sets with separate saves: the eight chapters (inkCamp8) and Classic (inkCamp). */
const CLASSIC=CAMP;
function campUse(story){CAMP=story?CHRON:CLASSIC;campKey=story?'inkCamp8':'inkCamp'}
campUse(true);
