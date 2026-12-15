# Caremate 产品目录维护

网站当前使用 `Catalogue of Caremate20201201.pdf` 的全部 11 个跨页（印刷第 01–22 页）。5 个分类下共有 48 个产品族、85 个明确列出的型号和 69 张网页图片。18 个产品族共用多个型号。一次性血压袖带在 PDF 中未列出型号，单独显示产品介绍。

## 文件位置

下表路径均以网站根目录为起点。

| 内容 | 文件 |
| --- | --- |
| 访客查看和下载的精简版 PDF | `public/files/Catalogue of Caremate20201201.pdf` |
| 下载地址 | `lib/catalogue.ts` |
| 产品总表，可按型号、名称或分类定位产品 ID | `caremate-product-database/database/generated/products-overview.csv` |
| 英文名称、说明、型号标签、参数和图片关系 | `caremate-product-database/database/products/<产品 ID>/product.yaml` |
| 产品主图和附图 | `public/caremate-product-database/database/products/<产品 ID>/images/` |
| 单品来源和图片裁切记录 | `caremate-product-database/database/products/<产品 ID>/source/provenance.json` |
| 提取的图片、来源清单和文件哈希 | `caremate-product-database/database/sources/catalogue-caremate-20201201/` |
| 分类和排序 | `caremate-product-database/database/categories.yaml` |
| 服务器读取的索引 | `caremate-product-database/database/generated/products-index.json` |
| 本机保留的原始 PDF、旧版 PDF 和上一版完整资料库 | `.catalogue-backups/2026-12-13/` |

本地备份已由 `.gitignore` 排除。仅当前目录的网页图片和下载版 PDF 放入 `public`。源数据、脚本及索引放在网站根目录下的 `caremate-product-database`，网站构建需要这份索引。网页上的搜索及分类菜单均读取当前产品库。

## 编辑产品

在总表查到产品 ID 后，修改对应的 `product.yaml`，保留原有 `id` 和 `slug` 即可延续网址。图片路径相对于该产品在 `public` 下的目录。主图由 `role: hero` 指定，缩略图按 `images` 的顺序排列。例如 CM-1329A 用第二张图 `images/gallery-02.webp` 作封面，仍保留 View 2 的编号。

- 公用说明写入 `description.en` 和 `features.en`。每个型号在 `variants` 中写一条，数字型号也要加引号，保持为字符串。
- `label.en` 用于简短标签，`specifications.en` 用于该型号的具体规格。例见 [成人及儿科双面听诊器](database/products/cm-4113-4213/product.yaml)。
- 只有部分型号适用的照片在 `modelSkus` 标明。共用照片省略该字段。每个产品仅有一张主图。例见 [足跟保护器](database/products/cm-hp1511/product.yaml)。
- 同一详情页可用 `#model-CM-4213` 等地址片段选中型号。搜索框支持带短横线、空格或紧凑写法的型号。
- 更换网站图片时同步维护 `sourceType` 和 `source/provenance.json` 中的来源映射。新增或移除整个产品族时，同步更新来源目录中的产品计数和原图清单。

在网站根目录运行以下命令。脚本依赖 Python 3、PyYAML 和 Pillow，生成 JSON 索引及 CSV 总表。只改图片也需运行一次，以更新缓存标识。

```bash
python3 caremate-product-database/scripts/build_index.py
python3 caremate-product-database/scripts/build_index.py --check
npm run build
```

## 本版来源说明

图片和文字取自原始 266,542,890 字节 PDF。原图清单保留原始对象编号、软遮罩、分辨率、版面位置和图像哈希。70 个图片对象经过色彩转换和遮罩还原，按最长边不超过 2400 像素存为无损 WebP。两幅调零示意图还原了原稿中的组合部件和矢量箭头。网页用图去除多余留白，按印刷方向摆放，并以最长边 1800 像素为上限导出。网页 PDF 移除 Illustrator 编辑数据并压缩部分高分辨率照片，印刷页码、文字和排版均保留。

印刷第 21 页的足跟保护器段落混入了一条血压袖带说明。网页省略该条，原文保存在产品来源记录中。第 15 页未将两款 Foam Wedge 分别对应到具体尺寸或硬度，两款共用图文。第 19 页转移气垫的尺寸图保留为可点击附图。对于没有标注型号的插图，页面不会自行推断配对关系。
