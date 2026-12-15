// The designed differences, in panel space (600 x 438). Scene painters toggle
// exactly these elements for the TWIN panel; hit circles are generous on purpose.
const d = (id, x, y, r, label) => ({ id, x, y, r, label });
export const DIFFERENCES = {
  glasshouse: [
    d('lantern', 118, 104, 42, 'The red lantern turned blue'),
    d('sun', 302, 78, 46, 'The sun lost its rays'),
    d('clock', 502, 96, 44, 'The clock jumped from 9 to 3'),
    d('butterfly', 392, 168, 40, 'An extra butterfly fluttered in'),
    d('cat', 452, 330, 52, 'The bench cat wandered off'),
    d('teapot', 348, 356, 44, 'The teapot turned purple'),
    d('flowers', 206, 348, 46, 'A pink flower bloomed extra'),
    d('can', 84, 372, 46, 'The watering can turned orange'),
  ],
  harbor: [
    d('lighthouse', 528, 128, 50, 'The lighthouse stripe turned teal'),
    d('gull', 150, 74, 42, 'An extra gull joined the sky'),
    d('bunting', 300, 118, 48, 'One bunting flag changed colour'),
    d('sail', 432, 212, 50, 'The big sail turned coral'),
    d('sign', 96, 206, 46, 'The fish sign flipped direction'),
    d('lamp', 216, 238, 42, 'The quay lamp went out'),
    d('awning', 330, 262, 50, 'The stall awning lost its stripes'),
    d('apples', 118, 344, 46, 'The apples turned green'),
    d('barrel', 468, 356, 46, 'A barrel rolled away'),
    d('jars', 262, 368, 44, 'An extra jar appeared'),
  ],
  observatory: [
    d('moon', 508, 92, 48, 'The moon waned to a crescent'),
    d('star', 472, 54, 36, 'A new star sparkles'),
    d('chart', 118, 116, 50, 'The star chart gained a line'),
    d('telescope', 300, 252, 56, 'The telescope turned brass-red'),
    d('owl', 452, 212, 46, 'The owl closed its eyes'),
    d('candle', 176, 268, 42, 'A candle flame went out'),
    d('book', 84, 330, 44, 'One book spine turned gold'),
    d('globe', 392, 344, 48, 'The globe continent changed'),
    d('hourglass', 512, 340, 44, 'The hourglass sand drained'),
    d('rug', 262, 398, 52, 'The rug diamond changed colour'),
    d('ladder', 540, 262, 42, 'A ladder rung vanished'),
    d('plant', 210, 180, 42, 'The fern grew an extra frond'),
  ],
};
export const diffsFor = (setId) => DIFFERENCES[setId] || [];
