export function cachedFn<
  Fn extends (...args: any) => any,
>(fn: Fn): (...args: Parameters<Fn>) => ReturnType<Fn> {
  const records: [Parameters<Fn>, ReturnType<Fn>][] = [];
  return (...args) => {
    const record = records.find(([argsRecord]) => argsRecord.every((argRecord, i) => argRecord === args[i]));
    if (record) {
      return record[1];
    }
    const result = fn(...args);
    records.push([args, result]);
    return result;
  };
}
