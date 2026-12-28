# 05. Other Templates, Metafields & Assets (Parts 6 & 7)

## 6.1 Collection
Hero strip (name + 1 line), category switch chips, sticky Filter & Sort buttons opening bottom sheet (Dawn facets), product count, 2-col grid, Load More (progressive enhancement over pagination links). Empty state: "Nothing matches these filters" + "Clear filters".

## 6.2 Cart Drawer & Cart Page
Full-height, 100% width mobile. Free-delivery progress bar **only if real threshold exists**. 72 px image, size, 48 px stepper, remove, price. One row of add-ons (loon 100 g, honey trial) with 1-tap add. Discount note, subtotal, taxes/shipping statement, fixed bottom "Checkout" button, payment icons. Empty state with 3 bestsellers. `cart.json` mirrors it without JS.

## 6.3 Our Story, Bilona Method & Lab Reports
- **Our Story:** founder photo, "Back to the soil" narrative, real-date timeline only, farmers/women (with consent), light Uttarakhand SVG map (Lalkuan & collection areas), honest sourcing statement, CTA.
- **Bilona Method:** 5 steps with real photos, short video, milk-to-ghee ratio (only if measured), link to lab reports.
- **Lab Reports (`page.lab-reports`):** editable block table — batch number, test date, product, PDF link.

## 6.4 Contact, FAQ, Policies & System Pages
- **Contact:** large WhatsApp, Call, Email buttons first, then form + map link.
- **FAQ:** grouped by Orders, Product, Delivery, Returns.
- **Policies:** 17 px body text, 70-char line length.
- **Blog / Article / Search / 404 / Password / Accounts / Gift Card:** recipes first in blog; article related product card; search reuses product cards; 404 mountain-path illustration ("This path ends here. Head back to the shop."); password logo + signup; Shopify new customer accounts styled in checkout/accounts editor; restyled gift card.
- **Checkout:** configured in Shopify Checkout Editor (logo, cream background, geru buttons, nearest font).

## 6.9 Product Metafields (Namespace: `ga`)
| Key | Type | Purpose |
|---|---|---|
| `card_title` | single_line_text_field | Short card title |
| `subtitle` | single_line_text_field | Under product title |
| `badge` | single_line_text_field | New, Bestseller, Festive |
| `net_quantity` | number_decimal | Litres or kg for unit price |
| `unit` | single_line_text_field | `litre` or `kg` |
| `net_weight_g` | number_integer | Net weight shown on page |
| `size_siblings` | list.product_reference | Pack-size navigation tiles |
| `bundle` | list.product_reference | Frequently bought together |
| `nutrition` | rich_text_field | Real label values |
| `usage` | rich_text_field | How to use |
| `storage` | rich_text_field | Storage advice |
| `lab_report` | file_reference | Batch PDF |
| `faq` | list.metaobject_reference | Per-product questions |

## 7. Assets & Licensing Rules
Priority: (1) Owner's real photography, (2) Original inline SVG code, (3) Commissioned Kumaoni Aipan / village art, (4) Free libraries verified per file (record in `docs/ASSET_LICENSES.md`).
- Never use AI-generated images to represent your farm, cattle, team, or customers.
- Never download or copy any file from `shop.barosi.in`.

Target Asset Weights:
- Logo (dark & light): SVG `<15 KB`
- Hero mobile ×3 (`1080×1350` JPG): `<90 KB` delivered
- Hero desktop ×3 (`2400×1000` JPG): `<180 KB` delivered
- Category cut-outs ×7 (`400×400` PNG): `<20 KB` delivered
- Product photos (`2000×2000` JPG): `<80 KB` phone width
- Bilona steps ×5 (`900×900` JPG): `<50 KB` delivered
- Founder & village (`1200×1500` JPG): `<100 KB` delivered
- Pahad banner (`1080×1200`, `2400×900`): SVG or JPG `<100 KB`
- Window frame, trail, icons: SVG `<8 KB` each
- Social share image (`1200×630` JPG): `<200 KB`
