import { Injectable } from '@angular/core';

@Injectable()
export class AudioRecorder {
  private mediaRecorder?: MediaRecorder;
  private chunks: BlobPart[] = [];
  private stream?: MediaStream;
  private _mimeType = '';

  private pickMimeType(): string {
    const candidates = [
      'audio/webm;codecs=opus',
      'audio/ogg;codecs=opus',
      'audio/mp4;codecs=mp4a.40.2',
      'audio/webm'
    ];
    for (const t of candidates) {
      if ((window as any).MediaRecorder?.isTypeSupported?.(t)) return t;
    }
    return '';
  }

  /**
   * شروع ضبط صدا
   * خروجی: MediaStream (برای ویژوالایزر)
   */
  async start(): Promise<MediaStream> {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this._mimeType = this.pickMimeType();

    this.mediaRecorder = new MediaRecorder(
      this.stream,
      this._mimeType ? { mimeType: this._mimeType } : undefined
    );
    this.chunks = [];

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };

    this.mediaRecorder.start(100);

    return this.stream; // 🔹 برای استفاده در canvas
  }

  /**
   * توقف ضبط
   */
  stop(): { blob: Blob; url: string; mimeType: string } {
    if (!this.mediaRecorder) throw new Error('Recorder not started');

    this.mediaRecorder.stop();
    this.stream?.getTracks().forEach((t) => t.stop());

    const mime =
      this._mimeType || this.mediaRecorder.mimeType || 'audio/webm';
    const blob = new Blob(this.chunks, { type: mime });
    const url = URL.createObjectURL(blob);

    this.mediaRecorder = undefined;
    this.stream = undefined;
    this.chunks = [];

    return { blob, url, mimeType: mime };
  }

  pause() {
    this.mediaRecorder?.pause();
  }

  resume() {
    this.mediaRecorder?.resume();
  }
}
