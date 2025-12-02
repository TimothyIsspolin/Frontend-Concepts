export interface MicroFrontend {
  mount(target: HTMLElement): void;
  unmount(target: HTMLElement): void;
}