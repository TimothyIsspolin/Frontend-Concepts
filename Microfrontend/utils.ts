import { MicroFrontend } from './abstraction';

export const registry = new Map<string, MicroFrontend>();

export const setMicroFrontend = (name: string, microFrontend: MicroFrontend): void => {
  registry.set(name, microFrontend);
};

export const getMicroFrontend = (name: string): MicroFrontend => registry.get(name) as MicroFrontend;