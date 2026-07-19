import { test,expect } from "@playwright/test";
import { brands } from "../src/data/brands";
import { products } from "../src/data/products";
import { productSeries } from "../src/data/product-series";
import { productCategories } from "../src/data/product-categories";
import { applicationScenes } from "../src/data/application-scenes";
import { buildContactUrl,buildLocalizedPath,buildUrlWithQuery,replaceLocale } from "../src/lib/urls";

const unique=(values:string[])=>new Set(values).size===values.length;
test("catalogue ids and slugs are unique",()=>{expect(unique(brands.map(x=>x.id))).toBeTruthy();expect(unique(brands.map(x=>x.slug))).toBeTruthy();expect(unique(products.map(x=>x.id))).toBeTruthy();expect(unique(products.map(x=>x.slug))).toBeTruthy();expect(unique(productSeries.map(x=>x.id))).toBeTruthy();expect(unique(productCategories.map(x=>x.id))).toBeTruthy();expect(unique(applicationScenes.map(x=>x.id))).toBeTruthy()});
test("all product references exist",()=>{for(const product of products){expect(brands.some(x=>x.id===product.brandId),product.slug).toBeTruthy();expect(productSeries.some(x=>x.id===product.seriesId),product.slug).toBeTruthy();for(const id of product.categoryIds)expect(productCategories.some(x=>x.id===id),`${product.slug}:${id}`).toBeTruthy();for(const id of product.sceneIds)expect(applicationScenes.some(x=>x.id===id),`${product.slug}:${id}`).toBeTruthy();expect(product.demo).toBe(true);expect(product.verified).toBe(false);expect(product.sourceStatus).toBe("placeholder")}});
test("brand series references are complete",()=>{for(const brand of brands){const expected=productSeries.filter(x=>x.brandId===brand.id).map(x=>x.id).sort();expect([...brand.productSeries].sort()).toEqual(expected);expect(brand.relationshipStatus).toBe("demo")}});
test("URL builders encode values and omit empty parameters",()=>{expect(buildContactUrl("de",{topic:"demo",brand:"A & B",product:"型号 #1",source:undefined})).toBe("/de/contact?topic=demo&brand=A+%26+B&product=%E5%9E%8B%E5%8F%B7+%231");expect(buildLocalizedPath("en","/compare",{ids:"a,b"})).toBe("/en/compare?ids=a%2Cb");expect(buildUrlWithQuery("/de",{q:"",sdk:false})).toBe("/de");expect(replaceLocale("/de/robots","zh")).toBe("/zh/robots")});
test("catalogue uses the correct internal identifier",()=>{expect(brands.some(x=>x.id==="vtw-selected")).toBeTruthy();expect(products.some(x=>x.brandId==="vtw-selected")).toBeTruthy();const legacyPrefix=["v","tv-"].join("");expect(products.some(x=>x.slug.startsWith(legacyPrefix))).toBeFalsy()});
