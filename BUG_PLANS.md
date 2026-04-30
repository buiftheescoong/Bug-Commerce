# Bug Injection Plan — vercel/commerce

## Tổng quan

25 bugs được inject đồng thời, phủ 7 loại bug. Tất cả bugs **tồn tại cùng lúc mà không conflict** — bug X tồn tại thì bug Y vẫn reproduce được.

**Pre-requisite (fix trước khi inject bugs)**: Thêm mock fallback cho `getCollection` và `getPage`/`getPages` trong `lib/shopify/index.ts` (hiện tại thiếu mock → crash collection pages và CMS pages).

---

## Pre-requisite Fix

**File**: `lib/shopify/index.ts`

### Fix `getCollection`
```ts
// Thêm vào đầu hàm getCollection (trước shopifyFetch):
if (!endpoint) {
  return MOCK_COLLECTIONS.find(c => c.handle === handle);
}
```

### Fix `getPage`
```ts
// Thêm vào đầu hàm getPage (trước shopifyFetch):
if (!endpoint) {
  return undefined as any;
}
```

### Fix `getPages`
```ts
// Thêm vào đầu hàm getPages (trước shopifyFetch):
if (!endpoint) {
  return [];
}
```

---

## Bug Type 1: UI Visual (4 bugs)

### Bug 1 — Giá hiện thô, không format
| | |
|---|---|
| **File** | `components/price.tsx` |
| **Trang** | Tất cả pages có giá |

**Mô tả**: Component `Price` bỏ qua `Intl.NumberFormat` và render thẳng giá trị số nguyên thô (`amount`), khiến giá không có ký hiệu tiền tệ ($, €) trên toàn bộ site.

**Thay đổi** (line 15-19):
```diff
- {`${new Intl.NumberFormat(undefined, {
-     style: "currency",
-     currency: currencyCode,
-     currencyDisplay: "narrowSymbol",
-   }).format(parseFloat(amount))}`}
+ {amount}
```

**Steps to reproduce**: Mở bất kỳ trang nào có giá sản phẩm.
**Expected**: `$29.99 USD`
**Actual**: `29.99 USD`

---

### Bug 2 — Label text quá to, tràn tile
| | |
|---|---|
| **File** | `components/label.tsx` |
| **Trang** | Homepage tiles, search grid tiles |

**Mô tả**: Font-size của tên sản phẩm trong label overlay bị set cứng thành `40px` thay vì mặc định, khiến text tràn ra ngoài container và đè lên ảnh sản phẩm.

**Thay đổi** (line 25):
```diff
- className="mr-4 line-clamp-2 grow pl-2 leading-none tracking-tight"
+ className="mr-4 grow pl-2 leading-none tracking-tight text-[40px]"
```

**Steps to reproduce**: Mở homepage hoặc `/search`, nhìn product tiles.
**Expected**: Tên sản phẩm nhỏ gọn trong label overlay phía dưới ảnh.
**Actual**: Text 40px, tràn ra ngoài label pill, đè lên hình sản phẩm.

---

### Bug 3 — Cart total price invisible (trắng trên trắng)
| | |
|---|---|
| **File** | `components/cart/modal.tsx` |
| **Trang** | Cart modal → phần "Total" |

**Mô tả**: Màu text của dòng "Total" bị đảo ngược so với nền — trắng trên nền trắng (light mode) và đen trên nền đen (dark mode) — khiến giá tổng không nhìn thấy được.

**Thay đổi** (line 212):
```diff
- className="text-right text-base text-black dark:text-white"
+ className="text-right text-base text-white dark:text-black"
```

**Steps to reproduce**: Add item to cart → mở cart → nhìn dòng "Total".
**Expected**: Giá total hiển thị rõ ràng.
**Actual**: Text màu trắng trên nền trắng (light mode) → invisible. Các dòng Taxes và Shipping vẫn hiển thị bình thường.

---

### Bug 4 — Desktop search bar biến mất
| | |
|---|---|
| **File** | `components/layout/navbar/index.tsx` |
| **Trang** | Navbar trên desktop (>768px), tất cả pages |

**Mô tả**: Container của search bar trên desktop bị set `width: 0` và `overflow: hidden`, khiến thanh tìm kiếm ẩn hoàn toàn trên màn hình rộng trong khi mobile search vẫn hoạt động.

**Thay đổi** (line 50):
```diff
- className="hidden justify-center md:flex md:w-1/3"
+ className="hidden justify-center md:flex md:w-0 md:overflow-hidden"
```

**Steps to reproduce**: Mở bất kỳ trang nào trên màn hình rộng desktop.
**Expected**: Search bar hiển thị ở giữa navbar.
**Actual**: Search bar width=0, bị ẩn hoàn toàn. Mobile search (trong hamburger menu) vẫn hoạt động.

---

## Bug Type 2: UI Interaction (3 bugs)

### Bug 5 — Gallery arrows không click được
| | |
|---|---|
| **File** | `components/product/gallery.tsx` |
| **Trang** | Product detail pages có nhiều ảnh |

**Mô tả**: Các nút prev/next trong gallery ảnh sản phẩm bị thêm `pointer-events-none` và `opacity-30`, khiến chúng hiển thị mờ và không nhận click event — người dùng không thể chuyển ảnh bằng arrow.

**Thay đổi** (line 29 — biến `buttonClassName`):
```diff
- "h-full px-6 transition-all ease-in-out hover:scale-110 hover:text-black dark:hover:text-white flex items-center justify-center"
+ "h-full px-6 transition-all ease-in-out hover:scale-110 hover:text-black dark:hover:text-white flex items-center justify-center pointer-events-none opacity-30"
```

**Steps to reproduce**: Vào `/product/slim-fit-jeans` (có 3 ảnh) → click mũi tên prev/next.
**Expected**: Ảnh chuyển sang ảnh tiếp theo/trước.
**Actual**: Arrows mờ 30% và không click được (`pointer-events-none`). Thumbnails phía dưới vẫn click được (workaround).

---

### Bug 6 — Mobile hamburger menu bị disabled
| | |
|---|---|
| **File** | `components/layout/navbar/mobile-menu.tsx` |
| **Trang** | Navbar trên mobile (<768px) |

**Mô tả**: Button mở mobile menu bị thêm attribute `disabled` và style `cursor-not-allowed opacity-50`, khiến người dùng trên mobile không thể mở navigation menu — chỉ desktop nav links mới accessible.

**Thay đổi** (line 35-41, thêm `disabled` và sửa className):
```diff
  <button
    onClick={openMobileMenu}
    aria-label="Open mobile menu"
-   className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-black transition-colors md:hidden dark:border-neutral-700 dark:text-white"
+   disabled
+   className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-black transition-colors md:hidden dark:border-neutral-700 dark:text-white cursor-not-allowed opacity-50"
  >
```

**Steps to reproduce**: Thu nhỏ trình duyệt xuống <768px → click hamburger icon (≡).
**Expected**: Menu mobile slide ra, hiện search + nav links.
**Actual**: Button bị mờ 50% và disabled, không mở được. Desktop nav links vẫn hoạt động.

---

### Bug 7 — Sort dropdown mobile không mở
| | |
|---|---|
| **File** | `components/layout/search/filter/dropdown.tsx` |
| **Trang** | `/search` trên mobile |

**Mô tả**: Handler `onClick` của sort dropdown bị thay bằng `e.stopPropagation()` thay vì toggle state `openSelect`, khiến dropdown không phản hồi khi click — người dùng mobile không thể sắp xếp sản phẩm.

**Thay đổi** (line 42-44):
```diff
- onClick={() => {
-   setOpenSelect(!openSelect);
- }}
+ onClick={(e: React.MouseEvent) => {
+   e.stopPropagation();
+ }}
```

**Steps to reproduce**: Thu nhỏ <768px → vào `/search` → click vào dropdown sort (hiện "Relevance").
**Expected**: Dropdown mở ra hiện options (Relevance, Trending, Latest arrivals, Price Low-High, Price High-Low).
**Actual**: Click không có phản hồi, dropdown không mở. Desktop sort list bên phải vẫn hoạt động.

---

## Bug Type 3: Functional (4 bugs)

### Bug 8 — Search có keyword luôn trả về rỗng
| | |
|---|---|
| **File** | `lib/shopify/mock-data.ts` |
| **Trang** | `/search?q=...` |

**Mô tả**: Hàm `getMockProducts` bỏ toàn bộ logic lọc và trả về mảng rỗng khi có query, khiến mọi từ khóa tìm kiếm đều cho kết quả "no products found" dù sản phẩm tồn tại.

**Thay đổi** (hàm `getMockProducts`):
```diff
  export function getMockProducts(query?: string): Product[] {
    if (!query) return MOCK_PRODUCTS;
-   const q = query.toLowerCase();
-   return MOCK_PRODUCTS.filter(p =>
-     p.title.toLowerCase().includes(q) ||
-     p.description.toLowerCase().includes(q) ||
-     p.tags.some(t => t.toLowerCase().includes(q))
-   );
+   return [];
  }
```

**Steps to reproduce**: Vào `/search` → gõ "tee" → Enter.
**Expected**: Hiện "Classic White T-Shirt".
**Actual**: `There are no products that match "tee"`. Browse `/search` không query → vẫn hiện đủ 6 products bình thường.

---

### Bug 9 — Tăng quantity nhảy 2 thay vì 1
| | |
|---|---|
| **File** | `components/cart/edit-item-quantity-button.tsx` |
| **Trang** | Cart modal → nút "+" |

**Mô tả**: Logic tính quantity mới khi nhấn "+" bị sai — tăng `item.quantity + 2` thay vì `+1`, khiến số lượng nhảy cách 2 mỗi lần click. Nút "−" vẫn giảm đúng 1.

**Thay đổi** (line 44):
```diff
- quantity: type === "plus" ? item.quantity + 1 : item.quantity - 1,
+ quantity: type === "plus" ? item.quantity + 2 : item.quantity - 1,
```

**Steps to reproduce**: Add item to cart → mở cart → click "+" trên item đó.
**Expected**: Quantity: 1 → 2.
**Actual**: Quantity: 1 → 3 (nhảy 2). Nút "−" vẫn giảm đúng 1.

---

### Bug 10 — Product page hiện sai currency (EUR thay vì USD)
| | |
|---|---|
| **File** | `components/product/product-description.tsx` |
| **Trang** | Product detail pages → giá cạnh tên sản phẩm |

**Mô tả**: `currencyCode` trong component giá ở trang product detail bị hardcode thành `"EUR"` thay vì lấy từ data, khiến giá hiện ký hiệu € và label "EUR" dù sản phẩm thực sự là USD.

**Thay đổi** (line 13-16):
```diff
  <Price
    amount={product.priceRange.maxVariantPrice.amount}
-   currencyCode={product.priceRange.maxVariantPrice.currencyCode}
+   currencyCode="EUR"
  />
```

**Steps to reproduce**: Vào `/product/classic-white-tee`.
**Expected**: Giá hiện `€29.99 EUR` (hoặc `29.99 EUR` nếu Bug 1 cũng active).
**Actual**: Giá hiện `$29.99 USD`. Giá trong cart modal và search grid vẫn là USD.

> **Lưu ý**: Expected/Actual ở đây đã swap để phản ánh đúng bug — EUR là sai, USD là đúng.

---

### Bug 11 — Checkout redirect đến trang không tồn tại
| | |
|---|---|
| **File** | `components/cart/actions.ts` |
| **Trang** | Cart modal → "Proceed to Checkout" |

**Mô tả**: Server action redirect checkout bị trỏ đến path `/not-found-checkout` cứng thay vì `cart.checkoutUrl`, khiến mọi lần bấm "Proceed to Checkout" đều kết thúc ở trang 404.

**Thay đổi** (line 100):
```diff
- redirect(cart!.checkoutUrl);
+ redirect('/not-found-checkout');
```

**Steps to reproduce**: Add item to cart → mở cart → click "Proceed to Checkout".
**Expected**: Redirect đến checkout URL.
**Actual**: Redirect đến `/not-found-checkout` → 404 page.

---

## Bug Type 4: Navigation (4 bugs)

### Bug 12 — Footer "Home" link dẫn đến 404
| | |
|---|---|
| **File** | `lib/shopify/mock-data.ts` |
| **Trang** | Footer trên mọi page |

**Mô tả**: URL của menu item "Home" trong footer mock data bị sai thành `/home` thay vì `/`, khiến click vào "Home" ở footer dẫn đến trang 404. Logo navbar vẫn link đúng.

**Thay đổi** (trong `MOCK_MENUS['next-js-frontend-footer-menu']`):
```diff
- { title: 'Home', url: '/' },
+ { title: 'Home', url: '/home' },
```

**Steps to reproduce**: Scroll xuống footer bất kỳ trang → click "Home".
**Expected**: Về trang chủ `/`.
**Actual**: Đến `/home` → 404. Logo trên navbar vẫn link đúng về `/`.

---

### Bug 13 — Carousel links dẫn đến product không tồn tại
| | |
|---|---|
| **File** | `components/carousel.tsx` |
| **Trang** | Homepage → carousel section |

**Mô tả**: Link của mỗi item trong carousel homepage bị prepend prefix `invalid-` vào handle, tạo ra URL như `/product/invalid-canvas-backpack` không tồn tại → 404. ThreeItemGrid bên trên vẫn link đúng.

**Thay đổi** (line 25):
```diff
- href={`/product/${product.handle}`}
+ href={`/product/invalid-${product.handle}`}
```

**Steps to reproduce**: Ở homepage → click vào product bất kỳ trong carousel (section scroll ngang phía dưới).
**Expected**: Đến product detail page.
**Actual**: Đến `/product/invalid-canvas-backpack` → 404. ThreeItemGrid links (3 ô lớn phía trên) vẫn hoạt động.

---

### Bug 14 — Header "Accessories" link sai path
| | |
|---|---|
| **File** | `lib/shopify/mock-data.ts` |
| **Trang** | Navbar header |

**Mô tả**: URL của menu item "Accessories" trong header nav bị set thành `/search/accessories-2024` thay vì `/search/accessories`, dẫn đến collection không tồn tại và hiện trang trống. Các link khác (All, Apparel, Footwear) không bị ảnh hưởng.

**Thay đổi** (trong `MOCK_MENUS['next-js-frontend-header-menu']`):
```diff
- { title: 'Accessories', url: '/search/accessories' },
+ { title: 'Accessories', url: '/search/accessories-2024' },
```

**Steps to reproduce**: Click "Accessories" trên navbar header.
**Expected**: Đến `/search/accessories` hiện Canvas Backpack + Wool Beanie.
**Actual**: Đến `/search/accessories-2024` → collection không tồn tại → "No products found in this collection". Các link "All", "Apparel", "Footwear" vẫn đúng.

---

### Bug 25 — Related products links đều về homepage
| | |
|---|---|
| **File** | `app/product/[handle]/page.tsx` |
| **Trang** | Product detail → "Related Products" section |

**Mô tả**: `href` của mỗi card trong section "Related Products" bị hardcode thành `"/"` thay vì `/product/${product.handle}`, khiến click vào bất kỳ related product nào đều redirect về trang chủ thay vì product detail tương ứng.

**Thay đổi** (line 129, trong hàm `RelatedProducts`):
```diff
  <Link
    className="relative h-full w-full"
-   href={`/product/${product.handle}`}
+   href={"/"}
    prefetch={true}
  >
```

**Steps to reproduce**: Vào `/product/classic-white-tee` → scroll xuống "Related Products" → click bất kỳ sản phẩm nào.
**Expected**: Đến trang product detail của sản phẩm đó.
**Actual**: Luôn redirect về homepage `/`. Search grid links và ThreeItemGrid links vẫn đúng.

---

## Bug Type 5: Error Display (3 bugs)

### Bug 15 — Console error giả trên mọi product page
| | |
|---|---|
| **File** | `app/product/[handle]/page.tsx` |
| **Trang** | Mọi product pages (server console) |

**Mô tả**: Một `console.error` giả mạo được thêm vào sau khi product load thành công, in ra message "CRITICAL: Product data integrity check failed" gây nhầm lẫn trong server log — trang vẫn render bình thường nhưng log trông như có lỗi nghiêm trọng.

**Thay đổi** (THÊM dòng sau `if (!product) return notFound();` tại line 56):
```ts
console.error('CRITICAL: Product data integrity check failed for handle:', params.handle, '- possible data corruption detected');
```

**Steps to reproduce**: Mở `/product/classic-white-tee` → check terminal đang chạy `pnpm dev`.
**Expected**: Không có error log.
**Actual**: Terminal hiện: `CRITICAL: Product data integrity check failed for handle: classic-white-tee - possible data corruption detected`. Page vẫn render bình thường.

---

### Bug 16 — Wool Beanie product page crash (Error Display)
| | |
|---|---|
| **File** | `app/product/[handle]/page.tsx` |
| **Trang** | `/product/wool-beanie` only |

**Mô tả**: Hàm `RelatedProducts` ném `Error` có chủ đích khi `productId` là ID của Wool Beanie, giả lập lỗi network timeout — chỉ trang `/product/wool-beanie` crash vào error boundary, các products khác không bị ảnh hưởng.

**Thay đổi** (THÊM dòng sau `const relatedProducts = await getProductRecommendations(id);` tại line 114, trong hàm `RelatedProducts`):
```ts
if (id === 'gid://shopify/Product/5') {
  throw new Error('Failed to fetch related products: network timeout');
}
```

**Steps to reproduce**: Vào `/product/wool-beanie`.
**Expected**: Product page hiện bình thường với gallery, description, add to cart.
**Actual**: Error boundary hiện "Oh no! There was an issue with our storefront." Các product khác không bị ảnh hưởng.

---

### Bug 17 — Error boundary log misleading console error
| | |
|---|---|
| **File** | `app/error.tsx` |
| **Trang** | Error boundary (khi có crash bất kỳ) |

**Mô tả**: Component error boundary thêm `console.error` giả về "Failed to recover component tree" mỗi khi được render, khiến browser console hiện thêm error misleading chồng lên actual error — UI "Oh no!" vẫn hoạt động bình thường.

**Thay đổi** (THÊM dòng đầu tiên trong function body):
```ts
console.error('Unhandled application error: Failed to recover component tree. Error boundary state is corrupted.');
```

**Steps to reproduce**: Trigger error (ví dụ vào `/product/wool-beanie` → bug 16 crash) → check console trình duyệt.
**Expected**: Chỉ hiện "Oh no!" UI, không có extra error log.
**Actual**: Console thêm: `Unhandled application error: Failed to recover component tree...`. UI error page vẫn hoạt động (nút "Try Again" vẫn click được).

---

## Bug Type 6: Data Sync (4 bugs)

### Bug 18 — Xóa cart item không có optimistic update
| | |
|---|---|
| **File** | `components/cart/delete-item-button.tsx` |
| **Trang** | Cart modal → nút X (xóa item) |

**Mô tả**: Lời gọi `optimisticUpdate(merchandiseId, "delete")` bị xóa khỏi form action, khiến UI cart không cập nhật ngay lập tức khi xóa item — item vẫn hiển thị 1–2 giây cho đến khi server response về.

**Thay đổi** (line 21-23):
```diff
  action={async () => {
-   optimisticUpdate(merchandiseId, "delete");
    removeItemAction();
  }}
```

**Steps to reproduce**: Add 2 items to cart → mở cart → click X trên một item.
**Expected**: Item biến mất ngay lập tức (optimistic UI update).
**Actual**: Item vẫn hiển thị 1-2 giây cho đến khi server response về. Add item và +/- quantity vẫn có optimistic update bình thường.

---

### Bug 19 — Cart modal không tự mở khi thêm sản phẩm
| | |
|---|---|
| **File** | `components/cart/modal.tsx` |
| **Trang** | Product pages → sau khi click "Add To Cart" |

**Mô tả**: `useEffect` theo dõi `cart.totalQuantity` bị mất lời gọi `setIsOpen(true)`, khiến cart modal không tự slide ra sau khi thêm sản phẩm — người dùng phải click thủ công vào icon giỏ hàng để xem cart.

**Thay đổi** (line 37-48, useEffect thứ 2 — xóa `setIsOpen(true)` nhưng giữ `quantityRef.current`):
```diff
  useEffect(() => {
    if (
      cart?.totalQuantity &&
      cart?.totalQuantity !== quantityRef.current &&
      cart?.totalQuantity > 0
    ) {
-     if (!isOpen) {
-       setIsOpen(true);
-     }
      quantityRef.current = cart?.totalQuantity;
    }
  }, [isOpen, cart?.totalQuantity, quantityRef]);
```

**Steps to reproduce**: Ở `/product/classic-white-tee` → chọn Size và Color → click "Add To Cart".
**Expected**: Cart modal tự slide ra từ phải, hiện item vừa thêm.
**Actual**: Không có gì xảy ra. Cart icon badge tăng số (đúng), nhưng phải click thủ công vào cart icon để mở.

---

### Bug 20 — Related Products hiện chính sản phẩm đang xem
| | |
|---|---|
| **File** | `lib/shopify/index.ts` |
| **Trang** | Product detail → "Related Products" section |

**Mô tả**: Filter trong `getProductRecommendations` (mock branch) bị đảo từ `!== productId` thành `=== productId`, khiến section "Related Products" trả về chính sản phẩm đang xem thay vì các sản phẩm khác.

**Thay đổi** (hàm `getProductRecommendations`, mock branch):
```diff
- return MOCK_PRODUCTS.filter(p => p.id !== productId).slice(0, 4);
+ return MOCK_PRODUCTS.filter(p => p.id === productId).slice(0, 4);
```

**Steps to reproduce**: Vào `/product/classic-white-tee` → scroll xuống "Related Products".
**Expected**: Hiện 4 sản phẩm khác (jeans, sneakers, backpack, beanie).
**Actual**: Hiện chính "Classic White T-Shirt". Section "Related Products" có 1 tile là sản phẩm đang xem.

---

### Bug 21 — Footwear collection không có sản phẩm
| | |
|---|---|
| **File** | `lib/shopify/mock-data.ts` |
| **Trang** | `/search/footwear` |

**Mô tả**: Mapping `COLLECTION_PRODUCTS['footwear']` bị đặt thành mảng rỗng, khiến `/search/footwear` không hiện sản phẩm nào. Leather Sneakers vẫn xuất hiện trong "All" collection và search results vì chúng dùng nguồn dữ liệu khác.

**Thay đổi** (trong object `COLLECTION_PRODUCTS`):
```diff
- 'footwear': ['leather-sneakers'],
+ 'footwear': [],
```

**Steps to reproduce**: Click "Footwear" trên navbar header → hoặc trực tiếp vào `/search/footwear`.
**Expected**: Hiện "Leather Sneakers" ($149.99).
**Actual**: "No products found in this collection". Leather Sneakers vẫn hiện trong "All" collection và khi search.

---

## Bug Type 7: Crash / Blank Page (3 bugs)

### Bug 22 — Collection page crash khi sort = Trending
| | |
|---|---|
| **File** | `app/search/[collection]/page.tsx` |
| **Trang** | `/search/apparel?sort=trending-desc` only |

**Mô tả**: Conditional throw giả lập lỗi "Sort index unavailable" khi đúng collection `apparel` và sort `trending-desc`, khiến chỉ tổ hợp cụ thể này crash vào error boundary — tất cả combinations khác (collection khác hoặc sort khác) vẫn hoạt động.

**Thay đổi** (THÊM sau `const products = await getCollectionProducts(...)` tại line 35-39):
```ts
if (params.collection === 'apparel' && sort === 'trending-desc') {
  throw new Error('Sort index unavailable for collection: apparel');
}
```

**Steps to reproduce**: Vào `/search/apparel` → click "Trending" trong sort filter bên phải.
**Expected**: Products sắp xếp theo trending.
**Actual**: Error boundary "Oh no!". Combinations khác không bị ảnh hưởng: `/search/apparel` (no sort) ✅, `/search/apparel?sort=price-asc` ✅, `/search/footwear?sort=trending-desc` ✅.

---

### Bug 23 — Sport-shorts product page crash (null featuredImage)
| | |
|---|---|
| **File** | `lib/shopify/mock-data.ts` |
| **Trang** | `/product/sport-shorts` only |

**Mô tả**: Field `featuredImage` của sản phẩm sport-shorts bị set thành `null`, gây `TypeError: Cannot read properties of null (reading 'url')` khi product page render. Carousel và search grid không bị ảnh hưởng vì dùng optional chaining `featuredImage?.url`.

**Thay đổi** (sport-shorts product, field `featuredImage`):
```diff
- featuredImage: { url: 'https://picsum.photos/seed/shorts6/600/600', altText: 'Athletic Sport Shorts', width: 600, height: 600 },
+ featuredImage: null as any,
```

**Steps to reproduce**: Vào `/product/sport-shorts`.
**Expected**: Product page render bình thường.
**Actual**: `TypeError: Cannot read properties of null (reading 'url')` tại line 63 (`product.featuredImage.url`) → Error boundary "Oh no!".

> **Lưu ý**: Sport-shorts vẫn hiện trong homepage carousel và search grid (dùng `featuredImage?.url` — optional chaining, không crash, chỉ ẩn ảnh).

---

### Bug 24 — Canvas-backpack product page crash (undefined images)
| | |
|---|---|
| **File** | `lib/shopify/mock-data.ts` |
| **Trang** | `/product/canvas-backpack` only |

**Mô tả**: Field `images` của canvas-backpack bị set thành `undefined`, gây `TypeError: Cannot read properties of undefined (reading 'slice')` khi product page gọi `product.images.slice(0, 5)` để build gallery. Carousel/search không bị ảnh hưởng vì không truy cập `images`.

**Thay đổi** (canvas-backpack product, field `images`):
```diff
- images: [
-   { url: 'https://picsum.photos/seed/bag4/600/600', altText: 'Canvas Backpack front', width: 600, height: 600 },
-   { url: 'https://picsum.photos/seed/bag4b/600/600', altText: 'Canvas Backpack interior', width: 600, height: 600 }
- ],
+ images: undefined as any,
```

**Steps to reproduce**: Vào `/product/canvas-backpack`.
**Expected**: Product page render bình thường với gallery.
**Actual**: `TypeError: Cannot read properties of undefined (reading 'slice')` tại `product.images.slice(0, 5)` → Error boundary "Oh no!".

> **Lưu ý**: Canvas Backpack vẫn hiện trong carousel/search (dùng `featuredImage?.url`, không truy cập `images`).

---

## Tổng hợp files cần sửa

| File | Bugs | Ghi chú |
|------|------|---------|
| `lib/shopify/index.ts` | Pre-fix + #20 | Fix mock + đảo filter |
| `lib/shopify/mock-data.ts` | #8, #12, #14, #21, #23, #24 | Sửa data + logic |
| `components/price.tsx` | #1 | Sửa format expression |
| `components/label.tsx` | #2 | Sửa className |
| `components/cart/modal.tsx` | #3, #19 | Sửa className + xóa setIsOpen |
| `components/layout/navbar/index.tsx` | #4 | Sửa className |
| `components/product/gallery.tsx` | #5 | Sửa buttonClassName |
| `components/layout/navbar/mobile-menu.tsx` | #6 | Thêm `disabled` |
| `components/layout/search/filter/dropdown.tsx` | #7 | Sửa onClick |
| `components/cart/edit-item-quantity-button.tsx` | #9 | Sửa +1 thành +2 |
| `components/product/product-description.tsx` | #10 | Hardcode `"EUR"` |
| `components/cart/actions.ts` | #11 | Sửa redirect path |
| `components/carousel.tsx` | #13 | Thêm `invalid-` prefix |
| `app/product/[handle]/page.tsx` | #15, #16, #25 | Thêm console.error, throw, sửa href |
| `components/cart/delete-item-button.tsx` | #18 | Xóa optimisticUpdate call |
| `app/error.tsx` | #17 | Thêm console.error |
| `app/search/[collection]/page.tsx` | #22 | Thêm conditional throw |

---

## Conflict Matrix

Tất cả 25 bugs tồn tại đồng thời. Không bug nào block bug khác:

| Bug | Component/Area bị ảnh hưởng | Conflict? |
|-----|---------------------------|-----------|
| 1 | Price formatting (visual only) | Không — prices vẫn render |
| 2 | Label text size (visual only) | Không — tiles vẫn clickable |
| 3 | Cart total row (visual only) | Không — các cart elements khác OK |
| 4 | Desktop navbar search bar | Không — mobile search vẫn OK |
| 5 | Gallery arrows only | Không — thumbnails vẫn OK |
| 6 | Mobile hamburger only | Không — desktop nav vẫn OK |
| 7 | Mobile sort dropdown only | Không — desktop sort vẫn OK |
| 8 | Search với keyword | Không — search không keyword vẫn OK |
| 9 | Cart "+" button only | Không — "−" button vẫn đúng |
| 10 | Product description price display | Không — cart/search prices vẫn USD |
| 11 | Checkout button only | Không — cart vẫn hoạt động |
| 12 | Footer "Home" link only | Không — navbar logo vẫn OK |
| 13 | Carousel links only | Không — ThreeItemGrid links vẫn OK |
| 14 | Header "Accessories" link only | Không — các nav links khác vẫn OK |
| 15 | Server console log only | Không — không ảnh hưởng UI |
| 16 | `/product/wool-beanie` only | Không — 5 products khác vẫn OK |
| 17 | Error boundary console log | Không — error UI vẫn hoạt động |
| 18 | Cart delete optimistic update | Không — item vẫn xóa được |
| 19 | Cart modal auto-open | Không — manual open vẫn OK |
| 20 | Related Products data | Không — main product content OK |
| 21 | `/search/footwear` only | Không — collections khác vẫn OK |
| 22 | `/search/apparel?sort=trending-desc` only | Không — các sort/collection khác OK |
| 23 | `/product/sport-shorts` only | Không — 5 products khác vẫn OK |
| 24 | `/product/canvas-backpack` only | Không — 5 products khác vẫn OK |
| 25 | Related Products links | Không — search/nav links vẫn OK |

### Products hoạt động bình thường (test bugs khác trên đây)
- `/product/classic-white-tee` ✅
- `/product/slim-fit-jeans` ✅
- `/product/leather-sneakers` ✅

### Products bị crash (bugs 16, 23, 24)
- `/product/wool-beanie` ❌ Bug 16
- `/product/sport-shorts` ❌ Bug 23
- `/product/canvas-backpack` ❌ Bug 24
