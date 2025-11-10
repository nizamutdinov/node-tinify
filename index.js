require('dotenv').config();
const tinify = require('tinify');
const fs = require('fs');
const path = require('path');

// Настройка API ключа
tinify.key = process.env.TINIFY_API_KEY;

// Папки для исходных и оптимизированных изображений
const INPUT_DIR = './images';
const OUTPUT_DIR = './optimizedImages';

// Поддерживаемые форматы изображений
const SUPPORTED_FORMATS = ['.png', '.jpg', '.jpeg', '.webp'];

/**
 * Создает директорию если она не существует
 */
function ensureDirectoryExists(directory, silent = false) {
  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
    if (!silent) {
      console.log(`✓ Создана директория: ${directory}`);
    }
  }
}

/**
 * Рекурсивно получает список файлов изображений из директории
 */
function getImageFiles(directory, baseDir = directory) {
  if (!fs.existsSync(directory)) {
    console.error(`✗ Директория не найдена: ${directory}`);
    return [];
  }

  let imageFiles = [];
  const items = fs.readdirSync(directory);

  for (const item of items) {
    const fullPath = path.join(directory, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Рекурсивно обходим подпапки
      imageFiles = imageFiles.concat(getImageFiles(fullPath, baseDir));
    } else if (stat.isFile()) {
      const ext = path.extname(item).toLowerCase();
      if (SUPPORTED_FORMATS.includes(ext)) {
        // Сохраняем относительный путь от базовой директории
        const relativePath = path.relative(baseDir, fullPath);
        imageFiles.push(relativePath);
      }
    }
  }

  return imageFiles;
}

/**
 * Оптимизирует одно изображение
 */
async function optimizeImage(inputPath, outputPath, relativePath) {
  try {
    // Создаем директорию для выходного файла если нужно
    const outputDir = path.dirname(outputPath);
    ensureDirectoryExists(outputDir, true);

    const source = tinify.fromFile(inputPath);
    await source.toFile(outputPath);

    // Получаем размеры файлов
    const inputSize = fs.statSync(inputPath).size;
    const outputSize = fs.statSync(outputPath).size;
    const savedBytes = inputSize - outputSize;
    const savedPercent = ((savedBytes / inputSize) * 100).toFixed(1);

    console.log(`✓ ${relativePath}`);
    console.log(`  ${formatBytes(inputSize)} → ${formatBytes(outputSize)} (сохранено ${savedPercent}%)`);

    return { success: true, savedBytes };
  } catch (error) {
    console.error(`✗ ${relativePath}: ${error.message}`);
    return { success: false, savedBytes: 0 };
  }
}

/**
 * Форматирует размер в байтах в читаемый формат
 */
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Основная функция
 */
async function main() {
  console.log('='.repeat(50));
  console.log('Tinify Image Optimizer');
  console.log('='.repeat(50));

  // Проверка API ключа
  if (!process.env.TINIFY_API_KEY) {
    console.error('\n✗ Ошибка: TINIFY_API_KEY не установлен');
    console.error('Пожалуйста, создайте файл .env и добавьте ваш API ключ:');
    console.error('TINIFY_API_KEY=your_api_key_here\n');
    process.exit(1);
  }

  // Создаем выходную директорию
  ensureDirectoryExists(OUTPUT_DIR);

  // Получаем список файлов
  const imageFiles = getImageFiles(INPUT_DIR);

  if (imageFiles.length === 0) {
    console.log(`\n✗ Не найдено изображений в директории: ${INPUT_DIR}`);
    console.log('Поддерживаемые форматы: PNG, JPG, JPEG, WebP\n');
    process.exit(0);
  }

  console.log(`\nНайдено изображений: ${imageFiles.length}`);
  console.log('-'.repeat(50));

  // Оптимизируем каждое изображение
  let totalSaved = 0;
  let successCount = 0;

  for (const relativePath of imageFiles) {
    const inputPath = path.join(INPUT_DIR, relativePath);
    const outputPath = path.join(OUTPUT_DIR, relativePath);

    const result = await optimizeImage(inputPath, outputPath, relativePath);
    if (result.success) {
      successCount++;
      totalSaved += result.savedBytes;
    }
  }

  // Итоговая статистика
  console.log('-'.repeat(50));
  console.log(`\nГотово! Оптимизировано: ${successCount}/${imageFiles.length}`);
  console.log(`Общая экономия: ${formatBytes(totalSaved)}`);

  // Информация об использовании API
  try {
    const compressionCount = tinify.compressionCount;
    console.log(`Использовано компрессий в этом месяце: ${compressionCount}/500`);
  } catch (error) {
    // Игнорируем ошибку если счетчик недоступен
  }

  console.log('='.repeat(50));
}

// Запуск программы
main().catch(error => {
  console.error('\n✗ Критическая ошибка:', error.message);
  process.exit(1);
});
