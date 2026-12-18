import { App } from 'obsidian';

/**
 * Сервис для низкоуровневых операций с файлами в Obsidian Vault
 */
export default class StorageService {
  constructor(private app: App) {}

  /**
   * Проверяет, существует ли папка, и создаёт её рекурсивно при необходимости
   */
  async ensureFolderExists(folderPath: string): Promise<void> {
    const adapter = this.app.vault.adapter;
    const normalized = folderPath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    if (!normalized) return;

    let current = '';
    for (const segment of normalized.split('/')) {
      if (!segment) continue;
      current = current ? `${current}/${segment}` : segment;
      if (!(await adapter.exists(current))) {
        await adapter.mkdir(current);
      }
    }
  }

  /**
   * Копирует файл .md из sourcePath в targetFolder
   */
  async copyFileWithAssets(sourcePath: string, targetFolder: string): Promise<string> {
    const adapter = this.app.vault.adapter;
    
    const fileName = this.getFileNameFromPath(sourcePath);
    const targetPath = `${targetFolder}/${fileName}`;
    
    const content = await adapter.read(sourcePath);
    
    await this.ensureFolderExists(targetFolder);
    await adapter.write(targetPath, content);
    
    return targetPath;
  }

  /**
   * Сканирует контент на медиафайлы, копирует их и обновляет пути
   */
  async copyMediaFiles(
    content: string,
    sourceFolder: string,
    targetAssetsFolder: string
  ): Promise<{ newContent: string; copiedFiles: string[] }> {
    const adapter = this.app.vault.adapter;
    const copiedFiles: string[] = [];
    let newContent = content;

    // Регулярное выражение для поиска ![[filename.ext]]
    const mediaRegex = /!\[\[([^\]|]+\.(?:png|jpg|jpeg|gif|svg|webp|mp3|wav|ogg|mp4|webm|mov))\]\]/g;
    
    const matches = Array.from(content.matchAll(mediaRegex));
    
    for (const match of matches) {
      const mediaFileName = match[1];
      const fullMediaPath = `${sourceFolder}/${mediaFileName}`;
      
      const mediaExists = await adapter.exists(fullMediaPath);
      
      if (!mediaExists) {
        continue;
      }
      
      await this.ensureFolderExists(targetAssetsFolder);
      
      const mediaContent = await adapter.readBinary(fullMediaPath);
      
      const targetMediaPath = `${targetAssetsFolder}/${mediaFileName}`;
      await adapter.writeBinary(targetMediaPath, mediaContent);
      
      const oldLink = match[0];
      const newLink = `![[assets/${mediaFileName}]]`;
      newContent = newContent.replace(oldLink, newLink);
      
      copiedFiles.push(mediaFileName);
    }

    return { newContent, copiedFiles };
  }

  /**
   * Проверяет существование файла
   */
  async fileExists(filePath: string): Promise<boolean> {
    const adapter = this.app.vault.adapter;
    return await adapter.exists(filePath);
  }

  /**
   * Извлекает имя файла из полного пути
   */
  getFileNameFromPath(filePath: string): string {
    return filePath.split('/').pop() || filePath;
  }
}
