// Wrapper para importar Greet do App.js (CommonJS) para Angular/TypeScript
export function Greet(arg1: string): Promise<string> {
  // @ts-ignore
  return (window as any)["go"]["main"]["App"]["Greet"](arg1);
}
