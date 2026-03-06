export interface ImageStorage {
  upload(file: File, folder?: string): Promise<string>;
}
