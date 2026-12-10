import type { ExportFormat, SavSummary, WorkerRequest, WorkerResponse } from './types';

type Pending = {
  resolve: (value: WorkerResponse) => void;
  reject: (error: Error) => void;
};

/**
 * Thin promise wrapper around the viewer Web Worker. Browser only: call it from event handlers,
 * never during render. Opening a new file replaces the worker, which frees the previous dataset.
 */
export class SavWorkerClient {
  private worker: Worker | null = null;
  private nextId = 1;
  private pending = new Map<number, Pending>();

  private start(): Worker {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const message = event.data;
      if (message.type === 'stage') return;
      const waiting = this.pending.get(message.id);
      if (!waiting) return;
      this.pending.delete(message.id);
      if (message.type === 'error') waiting.reject(new Error(message.message));
      else waiting.resolve(message);
    };
    worker.onerror = () =>
      this.failAll('The file reader stopped unexpectedly. Try the file again.');
    return worker;
  }

  private failAll(message: string) {
    for (const waiting of this.pending.values()) waiting.reject(new Error(message));
    this.pending.clear();
    this.worker?.terminate();
    this.worker = null;
  }

  private send(request: WorkerRequest): Promise<WorkerResponse> {
    const worker = this.worker ?? (this.worker = this.start());
    return new Promise((resolve, reject) => {
      this.pending.set(request.id, { resolve, reject });
      worker.postMessage(request);
    });
  }

  async parse(file: File): Promise<SavSummary> {
    this.terminate();
    const response = await this.send({ type: 'parse', id: this.nextId++, file });
    if (response.type !== 'parsed') throw new Error('Unexpected reply from the file reader.');
    return response.summary;
  }

  async export(format: ExportFormat, labels: boolean): Promise<Blob> {
    const response = await this.send({ type: 'export', id: this.nextId++, format, labels });
    if (response.type !== 'exported') throw new Error('Unexpected reply from the file reader.');
    return response.blob;
  }

  terminate() {
    this.failAll('Cancelled.');
  }
}
