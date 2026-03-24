const num = (val) => Number(val) || 0;
const str = (val) => String(val || '');

export const buildControllerFrame = (s) => {
  const relay_bits = str(s.relay_bits || '00000000');
  const p1 = num(s.pump1_power);
  const p2 = num(s.pump2_power);
  const p3 = num(s.pump3_power);
  const p4 = num(s.pump4_power);
  const mfreq = num(s.motor_frequency);
  const mflag = str(s.motor_flag || 'S');

  return `<${relay_bits},${p1},${p2},${p3},${p4},${mfreq},${mflag}>`;
};

// Pause service values from screenshot: relay_bits: "00000000", motor_flag: "S", others: 0
export const PAUSE_FRAME = `<00000000,0,0,0,0,0,S>`;
export const STOP_FRAME = `<00000000,0,0,0,0,0,S>`;
