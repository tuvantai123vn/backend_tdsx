export const toYMD = (d) => d.toISOString().slice(0,10);
export const todayVN = () => toYMD(new Date());
