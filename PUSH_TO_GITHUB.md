# Push ke GitHub

Setelah download zip ini, jalankan perintah berikut untuk push semua perubahan ke repo GitHub kamu:

```bash
# 1. Ekstrak zip ke folder baru
cd ~/Downloads
unzip tailwind-styled-v4-merged.zip -d .

# 2. Copy semua file baru ke dalam repo lokal yang sudah ada
#    (jika sudah ada clone dari GitHub)
rsync -av --exclude='.git' \
  tailwind-styled-v4-merged/ \
  /path/to/your/tailwind-styled-v4.1.1/

# 3. Atau gunakan folder ini langsung sebagai repo baru
cd tailwind-styled-v4-merged
git init
git remote add origin https://github.com/Dictionar32/tailwind-styled-v4.1.1.git
git add -A
git commit -m "feat: add improvements - validation, v4 plugins, starters, tests, bundle analyzer"
git push -u origin main --force

# Atau kalau sudah ada clone lokal:
cd /path/to/tailwind-styled-v4.1.1
git pull origin main
cp -r /path/to/tailwind-styled-v4-merged/* .
git add -A
git commit -m "feat: add improvements from session"
git push
```

## File yang ditambahkan

| File | Keterangan |
|------|-----------|
| `src/validation/propValidator.ts` | Prop validation dengan error messages jelas |
| `src/setup/intellisense.ts` | Auto-setup IntelliSense tanpa config manual |
| `src/plugins/tailwindV4Plugins.ts` | Typography, Forms, Aspect, Container Query, Animation, Interactivity plugins |
| `src/types/strong.ts` | Strong TypeScript types — full autocomplete variant + responsive props |
| `src/build/generateSafelist.ts` | Safelist generator |
| `src/build/generateTailwindTypes.ts` | Type generator (58k classes) |
| `tests/unit/propEngine.unit.test.ts` | ~140 assertions semua props |
| `tests/unit/validator.test.ts` | 35 assertions prop validator |
| `tests/integration/snapshot.test.ts` | 32 snapshot tests untuk deteksi regresi |
| `scripts/analyze-bundle.ts` | Bundle size analyzer + CI threshold check |
| `starters/next-starter/` | Next.js 16 starter template siap pakai |
| `starters/vite-starter/` | Vite 5 starter template siap pakai |

## File yang diupdate

| File | Perubahan |
|------|-----------|
| `package.json` | Scripts baru: test:unit, test:snapshot, analyze, setup, format |
| `src/index.ts` | Export baru: validation, v4 plugins, strong types |
| `.github/workflows/ci.yml` | 5-stage CI: lint → test-unit (matrix) → snapshot → build+analyze → publish |
| `tsconfig.test.json` | Fix include path |
| `.vscode/settings.json` | Tambahan classRegex patterns |
