# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Cart_Product_Added.spec.ts >> Cart Product Added >> Verify Cart Product Added
- Location: tests/DashboardTest/UI_Cart_Product_Added.spec.ts:33:9

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for automation practice" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Logout" [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link " Delete Account" [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link " Test Cases" [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link " API Testing" [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link " Video Tutorials" [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link " Contact us" [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as Sylvia Dooley
  - generic [ref=e47]:
    - list [ref=e48]:
      - listitem [ref=e49] [cursor=pointer]
      - listitem [ref=e50] [cursor=pointer]
      - listitem [ref=e51] [cursor=pointer]
    - generic [ref=e52]:
      - generic:
        - generic [ref=e53]:
          - heading "AutomationExercise" [level=1] [ref=e54]
          - heading "Full-Fledged practice website for Automation Engineers" [level=2] [ref=e55]
          - paragraph [ref=e56]:
            - text: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
            - link "Automation exercise platform" [ref=e57] [cursor=pointer]:
              - img [ref=e59]
              - text: Automation exercise platform
          - link "Test Cases" [ref=e61] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=e62]
          - link "APIs list for practice" [ref=e63] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=e64]
        - img "demo website for practice" [ref=e66]
    - link "" [ref=e67] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e68]: 
    - link "" [ref=e69] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e70]: 
  - generic [ref=e73]:
    - generic [ref=e75]:
      - heading "Category" [level=2] [ref=e76]
      - generic [ref=e77]:
        - heading " Women" [level=4] [ref=e80]:
          - link " Women" [ref=e81] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e83]: 
            - text: Women
        - heading " Men" [level=4] [ref=e86]:
          - link " Men" [ref=e87] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e89]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e92]:
          - link " Kids" [ref=e93] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e95]: 
            - text: Kids
      - generic [ref=e96]:
        - heading "Brands" [level=2] [ref=e97]
        - list [ref=e99]:
          - listitem [ref=e100]:
            - link "(6) Polo" [ref=e101] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e102]: (6)
              - text: Polo
          - listitem [ref=e103]:
            - link "(5) H&M" [ref=e104] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e105]: (5)
              - text: H&M
          - listitem [ref=e106]:
            - link "(5) Madame" [ref=e107] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e108]: (5)
              - text: Madame
          - listitem [ref=e109]:
            - link "(3) Mast & Harbour" [ref=e110] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e111]: (3)
              - text: Mast & Harbour
          - listitem [ref=e112]:
            - link "(4) Babyhug" [ref=e113] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e114]: (4)
              - text: Babyhug
          - listitem [ref=e115]:
            - link "(3) Allen Solly Junior" [ref=e116] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e117]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e118]:
            - link "(3) Kookie Kids" [ref=e119] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e120]: (3)
              - text: Kookie Kids
          - listitem [ref=e121]:
            - link "(5) Biba" [ref=e122] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e123]: (5)
              - text: Biba
    - generic [ref=e124]:
      - generic [ref=e125]:
        - heading "Features Items" [level=2] [ref=e126]
        - generic [ref=e128]:
          - generic [ref=e129]:
            - generic [ref=e130]:
              - img "ecommerce website products" [ref=e131]
              - heading "Rs. 500" [level=2] [ref=e132]
              - paragraph [ref=e133]: Blue Top
              - generic [ref=e134] [cursor=pointer]:
                - generic [ref=e135]: 
                - text: Add to cart
            - generic [ref=e137]:
              - heading "Rs. 500" [level=2] [ref=e138]
              - paragraph [ref=e139]: Blue Top
              - generic [ref=e140] [cursor=pointer]:
                - generic [ref=e141]: 
                - text: Add to cart
          - list [ref=e143]:
            - listitem [ref=e144]:
              - link " View Product" [ref=e145] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e146]: 
                - text: View Product
        - generic [ref=e148]:
          - generic [ref=e149]:
            - generic [ref=e150]:
              - img "ecommerce website products" [ref=e151]
              - heading "Rs. 400" [level=2] [ref=e152]
              - paragraph [ref=e153]: Men Tshirt
              - generic [ref=e154] [cursor=pointer]:
                - generic [ref=e155]: 
                - text: Add to cart
            - generic [ref=e156]:
              - heading "Rs. 400" [level=2] [ref=e157]
              - paragraph [ref=e158]: Men Tshirt
              - generic [ref=e159] [cursor=pointer]:
                - generic [ref=e160]: 
                - text: Add to cart
          - list [ref=e162]:
            - listitem [ref=e163]:
              - link " View Product" [ref=e164] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e165]: 
                - text: View Product
        - generic [ref=e167]:
          - generic [ref=e168]:
            - generic [ref=e169]:
              - img "ecommerce website products" [ref=e170]
              - heading "Rs. 1000" [level=2] [ref=e171]
              - paragraph [ref=e172]: Sleeveless Dress
              - generic [ref=e173] [cursor=pointer]:
                - generic [ref=e174]: 
                - text: Add to cart
            - generic [ref=e175]:
              - heading "Rs. 1000" [level=2] [ref=e176]
              - paragraph [ref=e177]: Sleeveless Dress
              - generic [ref=e178] [cursor=pointer]:
                - generic [ref=e179]: 
                - text: Add to cart
          - list [ref=e181]:
            - listitem [ref=e182]:
              - link " View Product" [ref=e183] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e184]: 
                - text: View Product
        - generic [ref=e186]:
          - generic [ref=e187]:
            - generic [ref=e188]:
              - img "ecommerce website products" [ref=e189]
              - heading "Rs. 1500" [level=2] [ref=e190]
              - paragraph [ref=e191]: Stylish Dress
              - generic [ref=e192] [cursor=pointer]:
                - generic [ref=e193]: 
                - text: Add to cart
            - generic [ref=e194]:
              - heading "Rs. 1500" [level=2] [ref=e195]
              - paragraph [ref=e196]: Stylish Dress
              - generic [ref=e197] [cursor=pointer]:
                - generic [ref=e198]: 
                - text: Add to cart
          - list [ref=e200]:
            - listitem [ref=e201]:
              - link " View Product" [ref=e202] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e203]: 
                - text: View Product
        - generic [ref=e205]:
          - generic [ref=e206]:
            - generic [ref=e207]:
              - img "ecommerce website products" [ref=e208]
              - heading "Rs. 600" [level=2] [ref=e209]
              - paragraph [ref=e210]: Winter Top
              - generic [ref=e211] [cursor=pointer]:
                - generic [ref=e212]: 
                - text: Add to cart
            - generic [ref=e213]:
              - heading "Rs. 600" [level=2] [ref=e214]
              - paragraph [ref=e215]: Winter Top
              - generic [ref=e216] [cursor=pointer]:
                - generic [ref=e217]: 
                - text: Add to cart
          - list [ref=e219]:
            - listitem [ref=e220]:
              - link " View Product" [ref=e221] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e222]: 
                - text: View Product
        - generic [ref=e224]:
          - generic [ref=e225]:
            - generic [ref=e226]:
              - img "ecommerce website products" [ref=e227]
              - heading "Rs. 400" [level=2] [ref=e228]
              - paragraph [ref=e229]: Summer White Top
              - generic [ref=e230] [cursor=pointer]:
                - generic [ref=e231]: 
                - text: Add to cart
            - generic [ref=e232]:
              - heading "Rs. 400" [level=2] [ref=e233]
              - paragraph [ref=e234]: Summer White Top
              - generic [ref=e235] [cursor=pointer]:
                - generic [ref=e236]: 
                - text: Add to cart
          - list [ref=e238]:
            - listitem [ref=e239]:
              - link " View Product" [ref=e240] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e241]: 
                - text: View Product
        - generic [ref=e243]:
          - generic [ref=e244]:
            - generic [ref=e245]:
              - img "ecommerce website products" [ref=e246]
              - heading "Rs. 1000" [level=2] [ref=e247]
              - paragraph [ref=e248]: Madame Top For Women
              - generic [ref=e249] [cursor=pointer]:
                - generic [ref=e250]: 
                - text: Add to cart
            - generic [ref=e251]:
              - heading "Rs. 1000" [level=2] [ref=e252]
              - paragraph [ref=e253]: Madame Top For Women
              - generic [ref=e254] [cursor=pointer]:
                - generic [ref=e255]: 
                - text: Add to cart
          - list [ref=e257]:
            - listitem [ref=e258]:
              - link " View Product" [ref=e259] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e260]: 
                - text: View Product
        - generic [ref=e262]:
          - generic [ref=e263]:
            - generic [ref=e264]:
              - img "ecommerce website products" [ref=e265]
              - heading "Rs. 700" [level=2] [ref=e266]
              - paragraph [ref=e267]: Fancy Green Top
              - generic [ref=e268] [cursor=pointer]:
                - generic [ref=e269]: 
                - text: Add to cart
            - generic [ref=e270]:
              - heading "Rs. 700" [level=2] [ref=e271]
              - paragraph [ref=e272]: Fancy Green Top
              - generic [ref=e273] [cursor=pointer]:
                - generic [ref=e274]: 
                - text: Add to cart
          - list [ref=e276]:
            - listitem [ref=e277]:
              - link " View Product" [ref=e278] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e279]: 
                - text: View Product
        - generic [ref=e281]:
          - generic [ref=e282]:
            - generic [ref=e283]:
              - img "ecommerce website products" [ref=e284]
              - heading "Rs. 499" [level=2] [ref=e285]
              - paragraph [ref=e286]:
                - text: Sleeves Printed Top - White
                - link "Website development services" [ref=e287] [cursor=pointer]:
                  - img [ref=e289]
                  - text: Website development services
              - generic [ref=e291] [cursor=pointer]:
                - generic [ref=e292]: 
                - text: Add to cart
            - generic [ref=e293]:
              - heading "Rs. 499" [level=2] [ref=e294]
              - paragraph [ref=e295]: Sleeves Printed Top - White
              - generic [ref=e296] [cursor=pointer]:
                - generic [ref=e297]: 
                - text: Add to cart
          - list [ref=e299]:
            - listitem [ref=e300]:
              - link " View Product" [ref=e301] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e302]: 
                - text: View Product
        - generic [ref=e304]:
          - generic [ref=e305]:
            - generic [ref=e306]:
              - img "ecommerce website products" [ref=e307]
              - heading "Rs. 359" [level=2] [ref=e308]
              - paragraph [ref=e309]:
                - text: Half Sleeves Top Schiffli Detailing - Pink
                - link "Quality assurance consulting" [ref=e310] [cursor=pointer]:
                  - img [ref=e312]
                  - text: Quality assurance consulting
              - generic [ref=e314] [cursor=pointer]:
                - generic [ref=e315]: 
                - text: Add to cart
            - generic [ref=e316]:
              - heading "Rs. 359" [level=2] [ref=e317]
              - paragraph [ref=e318]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e319] [cursor=pointer]:
                - generic [ref=e320]: 
                - text: Add to cart
          - list [ref=e322]:
            - listitem [ref=e323]:
              - link " View Product" [ref=e324] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e325]: 
                - text: View Product
        - generic [ref=e327]:
          - generic [ref=e328]:
            - generic [ref=e329]:
              - img "ecommerce website products" [ref=e330]
              - heading "Rs. 278" [level=2] [ref=e331]
              - paragraph [ref=e332]: Frozen Tops For Kids
              - generic [ref=e333] [cursor=pointer]:
                - generic [ref=e334]: 
                - text: Add to cart
            - generic [ref=e335]:
              - heading "Rs. 278" [level=2] [ref=e336]
              - paragraph [ref=e337]: Frozen Tops For Kids
              - generic [ref=e338] [cursor=pointer]:
                - generic [ref=e339]: 
                - text: Add to cart
          - list [ref=e341]:
            - listitem [ref=e342]:
              - link " View Product" [ref=e343] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e344]: 
                - text: View Product
        - generic [ref=e346]:
          - generic [ref=e347]:
            - generic [ref=e348]:
              - img "ecommerce website products" [ref=e349]
              - heading "Rs. 679" [level=2] [ref=e350]
              - paragraph [ref=e351]: Full Sleeves Top Cherry - Pink
              - generic [ref=e352] [cursor=pointer]:
                - generic [ref=e353]: 
                - text: Add to cart
            - generic [ref=e354]:
              - heading "Rs. 679" [level=2] [ref=e355]
              - paragraph [ref=e356]: Full Sleeves Top Cherry - Pink
              - generic [ref=e357] [cursor=pointer]:
                - generic [ref=e358]: 
                - text: Add to cart
          - list [ref=e360]:
            - listitem [ref=e361]:
              - link " View Product" [ref=e362] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e363]: 
                - text: View Product
        - generic [ref=e365]:
          - generic [ref=e366]:
            - generic [ref=e367]:
              - img "ecommerce website products" [ref=e368]
              - heading "Rs. 315" [level=2] [ref=e369]
              - paragraph [ref=e370]: Printed Off Shoulder Top - White
              - generic [ref=e371] [cursor=pointer]:
                - generic [ref=e372]: 
                - text: Add to cart
            - generic [ref=e373]:
              - heading "Rs. 315" [level=2] [ref=e374]
              - paragraph [ref=e375]: Printed Off Shoulder Top - White
              - generic [ref=e376] [cursor=pointer]:
                - generic [ref=e377]: 
                - text: Add to cart
          - list [ref=e379]:
            - listitem [ref=e380]:
              - link " View Product" [ref=e381] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e382]: 
                - text: View Product
        - generic [ref=e384]:
          - generic [ref=e385]:
            - generic [ref=e386]:
              - img "ecommerce website products" [ref=e387]
              - heading "Rs. 478" [level=2] [ref=e388]
              - paragraph [ref=e389]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e390] [cursor=pointer]:
                - generic [ref=e391]: 
                - text: Add to cart
            - generic [ref=e392]:
              - heading "Rs. 478" [level=2] [ref=e393]
              - paragraph [ref=e394]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e395] [cursor=pointer]:
                - generic [ref=e396]: 
                - text: Add to cart
          - list [ref=e398]:
            - listitem [ref=e399]:
              - link " View Product" [ref=e400] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e401]: 
                - text: View Product
        - generic [ref=e403]:
          - generic [ref=e404]:
            - generic [ref=e405]:
              - img "ecommerce website products" [ref=e406]
              - heading "Rs. 1200" [level=2] [ref=e407]
              - paragraph [ref=e408]: Little Girls Mr. Panda Shirt
              - generic [ref=e409] [cursor=pointer]:
                - generic [ref=e410]: 
                - text: Add to cart
            - generic [ref=e411]:
              - heading "Rs. 1200" [level=2] [ref=e412]
              - paragraph [ref=e413]: Little Girls Mr. Panda Shirt
              - generic [ref=e414] [cursor=pointer]:
                - generic [ref=e415]: 
                - text: Add to cart
          - list [ref=e417]:
            - listitem [ref=e418]:
              - link " View Product" [ref=e419] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e420]: 
                - text: View Product
        - generic [ref=e422]:
          - generic [ref=e423]:
            - generic [ref=e424]:
              - img "ecommerce website products" [ref=e425]
              - heading "Rs. 1050" [level=2] [ref=e426]
              - paragraph [ref=e427]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e428] [cursor=pointer]:
                - generic [ref=e429]: 
                - text: Add to cart
            - generic [ref=e430]:
              - heading "Rs. 1050" [level=2] [ref=e431]
              - paragraph [ref=e432]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e433] [cursor=pointer]:
                - generic [ref=e434]: 
                - text: Add to cart
          - list [ref=e436]:
            - listitem [ref=e437]:
              - link " View Product" [ref=e438] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e439]: 
                - text: View Product
        - generic [ref=e441]:
          - generic [ref=e442]:
            - generic [ref=e443]:
              - img "ecommerce website products" [ref=e444]
              - heading "Rs. 1190" [level=2] [ref=e445]
              - paragraph [ref=e446]: Cotton Mull Embroidered Dress
              - generic [ref=e447] [cursor=pointer]:
                - generic [ref=e448]: 
                - text: Add to cart
            - generic [ref=e449]:
              - heading "Rs. 1190" [level=2] [ref=e450]
              - paragraph [ref=e451]: Cotton Mull Embroidered Dress
              - generic [ref=e452] [cursor=pointer]:
                - generic [ref=e453]: 
                - text: Add to cart
          - list [ref=e455]:
            - listitem [ref=e456]:
              - link " View Product" [ref=e457] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e458]: 
                - text: View Product
        - generic [ref=e460]:
          - generic [ref=e461]:
            - generic [ref=e462]:
              - img "ecommerce website products" [ref=e463]
              - heading "Rs. 1530" [level=2] [ref=e464]
              - paragraph [ref=e465]: Blue Cotton Indie Mickey Dress
              - generic [ref=e466] [cursor=pointer]:
                - generic [ref=e467]: 
                - text: Add to cart
            - generic [ref=e468]:
              - heading "Rs. 1530" [level=2] [ref=e469]
              - paragraph [ref=e470]: Blue Cotton Indie Mickey Dress
              - generic [ref=e471] [cursor=pointer]:
                - generic [ref=e472]: 
                - text: Add to cart
          - list [ref=e474]:
            - listitem [ref=e475]:
              - link " View Product" [ref=e476] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e477]: 
                - text: View Product
        - generic [ref=e479]:
          - generic [ref=e480]:
            - generic [ref=e481]:
              - img "ecommerce website products" [ref=e482]
              - heading "Rs. 1600" [level=2] [ref=e483]
              - paragraph [ref=e484]:
                - text: Long Maxi Tulle Fancy Dress Up Outfits -Pink
                - link "API testing services" [ref=e485] [cursor=pointer]:
                  - img [ref=e487]
                  - text: API testing services
              - generic [ref=e489] [cursor=pointer]:
                - generic [ref=e490]: 
                - text: Add to cart
            - generic [ref=e491]:
              - heading "Rs. 1600" [level=2] [ref=e492]
              - paragraph [ref=e493]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e494] [cursor=pointer]:
                - generic [ref=e495]: 
                - text: Add to cart
          - list [ref=e497]:
            - listitem [ref=e498]:
              - link " View Product" [ref=e499] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e500]: 
                - text: View Product
        - generic [ref=e502]:
          - generic [ref=e503]:
            - generic [ref=e504]:
              - img "ecommerce website products" [ref=e505]
              - heading "Rs. 1100" [level=2] [ref=e506]
              - paragraph [ref=e507]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e508] [cursor=pointer]:
                - generic [ref=e509]: 
                - text: Add to cart
            - generic [ref=e510]:
              - heading "Rs. 1100" [level=2] [ref=e511]
              - paragraph [ref=e512]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e513] [cursor=pointer]:
                - generic [ref=e514]: 
                - text: Add to cart
          - list [ref=e516]:
            - listitem [ref=e517]:
              - link " View Product" [ref=e518] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e519]: 
                - text: View Product
        - generic [ref=e521]:
          - generic [ref=e522]:
            - generic [ref=e523]:
              - img "ecommerce website products" [ref=e524]
              - heading "Rs. 849" [level=2] [ref=e525]
              - paragraph [ref=e526]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e527] [cursor=pointer]:
                - generic [ref=e528]: 
                - text: Add to cart
            - generic [ref=e529]:
              - heading "Rs. 849" [level=2] [ref=e530]
              - paragraph [ref=e531]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e532] [cursor=pointer]:
                - generic [ref=e533]: 
                - text: Add to cart
          - list [ref=e535]:
            - listitem [ref=e536]:
              - link " View Product" [ref=e537] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e538]: 
                - text: View Product
        - generic [ref=e540]:
          - generic [ref=e541]:
            - generic [ref=e542]:
              - img "ecommerce website products" [ref=e543]
              - heading "Rs. 1299" [level=2] [ref=e544]
              - paragraph [ref=e545]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e546] [cursor=pointer]:
                - generic [ref=e547]: 
                - text: Add to cart
            - generic [ref=e548]:
              - heading "Rs. 1299" [level=2] [ref=e549]
              - paragraph [ref=e550]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e551] [cursor=pointer]:
                - generic [ref=e552]: 
                - text: Add to cart
          - list [ref=e554]:
            - listitem [ref=e555]:
              - link " View Product" [ref=e556] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e557]: 
                - text: View Product
        - generic [ref=e559]:
          - generic [ref=e560]:
            - generic [ref=e561]:
              - img "ecommerce website products" [ref=e562]
              - heading "Rs. 1000" [level=2] [ref=e563]
              - paragraph [ref=e564]: Green Side Placket Detail T-Shirt
              - generic [ref=e565] [cursor=pointer]:
                - generic [ref=e566]: 
                - text: Add to cart
            - generic [ref=e567]:
              - heading "Rs. 1000" [level=2] [ref=e568]
              - paragraph [ref=e569]: Green Side Placket Detail T-Shirt
              - generic [ref=e570] [cursor=pointer]:
                - generic [ref=e571]: 
                - text: Add to cart
          - list [ref=e573]:
            - listitem [ref=e574]:
              - link " View Product" [ref=e575] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e576]: 
                - text: View Product
        - generic [ref=e578]:
          - generic [ref=e579]:
            - generic [ref=e580]:
              - img "ecommerce website products" [ref=e581]
              - heading "Rs. 1500" [level=2] [ref=e582]
              - paragraph [ref=e583]: Premium Polo T-Shirts
              - generic [ref=e584] [cursor=pointer]:
                - generic [ref=e585]: 
                - text: Add to cart
            - generic [ref=e586]:
              - heading "Rs. 1500" [level=2] [ref=e587]
              - paragraph [ref=e588]: Premium Polo T-Shirts
              - generic [ref=e589] [cursor=pointer]:
                - generic [ref=e590]: 
                - text: Add to cart
          - list [ref=e592]:
            - listitem [ref=e593]:
              - link " View Product" [ref=e594] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e595]: 
                - text: View Product
        - generic [ref=e597]:
          - generic [ref=e598]:
            - generic [ref=e599]:
              - img "ecommerce website products" [ref=e600]
              - heading "Rs. 850" [level=2] [ref=e601]
              - paragraph [ref=e602]: Pure Cotton Neon Green Tshirt
              - generic [ref=e603] [cursor=pointer]:
                - generic [ref=e604]: 
                - text: Add to cart
            - generic [ref=e605]:
              - heading "Rs. 850" [level=2] [ref=e606]
              - paragraph [ref=e607]: Pure Cotton Neon Green Tshirt
              - generic [ref=e608] [cursor=pointer]:
                - generic [ref=e609]: 
                - text: Add to cart
          - list [ref=e611]:
            - listitem [ref=e612]:
              - link " View Product" [ref=e613] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e614]: 
                - text: View Product
        - generic [ref=e616]:
          - generic [ref=e617]:
            - generic [ref=e618]:
              - img "ecommerce website products" [ref=e619]
              - heading "Rs. 799" [level=2] [ref=e620]
              - paragraph [ref=e621]: Soft Stretch Jeans
              - generic [ref=e622] [cursor=pointer]:
                - generic [ref=e623]: 
                - text: Add to cart
            - generic [ref=e624]:
              - heading "Rs. 799" [level=2] [ref=e625]
              - paragraph [ref=e626]: Soft Stretch Jeans
              - generic [ref=e627] [cursor=pointer]:
                - generic [ref=e628]: 
                - text: Add to cart
          - list [ref=e630]:
            - listitem [ref=e631]:
              - link " View Product" [ref=e632] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e633]: 
                - text: View Product
        - generic [ref=e635]:
          - generic [ref=e636]:
            - generic [ref=e637]:
              - img "ecommerce website products" [ref=e638]
              - heading "Rs. 1200" [level=2] [ref=e639]
              - paragraph [ref=e640]: Regular Fit Straight Jeans
              - generic [ref=e641] [cursor=pointer]:
                - generic [ref=e642]: 
                - text: Add to cart
            - generic [ref=e643]:
              - heading "Rs. 1200" [level=2] [ref=e644]
              - paragraph [ref=e645]: Regular Fit Straight Jeans
              - generic [ref=e646] [cursor=pointer]:
                - generic [ref=e647]: 
                - text: Add to cart
          - list [ref=e649]:
            - listitem [ref=e650]:
              - link " View Product" [ref=e651] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e652]: 
                - text: View Product
        - generic [ref=e654]:
          - generic [ref=e655]:
            - generic [ref=e656]:
              - img "ecommerce website products" [ref=e657]
              - heading "Rs. 1400" [level=2] [ref=e658]
              - paragraph [ref=e659]: Grunt Blue Slim Fit Jeans
              - generic [ref=e660] [cursor=pointer]:
                - generic [ref=e661]: 
                - text: Add to cart
            - generic [ref=e662]:
              - heading "Rs. 1400" [level=2] [ref=e663]
              - paragraph [ref=e664]: Grunt Blue Slim Fit Jeans
              - generic [ref=e665] [cursor=pointer]:
                - generic [ref=e666]: 
                - text: Add to cart
          - list [ref=e668]:
            - listitem [ref=e669]:
              - link " View Product" [ref=e670] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e671]: 
                - text: View Product
        - generic [ref=e673]:
          - generic [ref=e674]:
            - generic [ref=e675]:
              - img "ecommerce website products" [ref=e676]
              - heading "Rs. 2300" [level=2] [ref=e677]
              - paragraph [ref=e678]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e679] [cursor=pointer]:
                - generic [ref=e680]: 
                - text: Add to cart
            - generic [ref=e681]:
              - heading "Rs. 2300" [level=2] [ref=e682]
              - paragraph [ref=e683]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e684] [cursor=pointer]:
                - generic [ref=e685]: 
                - text: Add to cart
          - list [ref=e687]:
            - listitem [ref=e688]:
              - link " View Product" [ref=e689] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e690]: 
                - text: View Product
        - generic [ref=e692]:
          - generic [ref=e693]:
            - generic [ref=e694]:
              - img "ecommerce website products" [ref=e695]
              - heading "Rs. 3000" [level=2] [ref=e696]
              - paragraph [ref=e697]: Cotton Silk Hand Block Print Saree
              - generic [ref=e698] [cursor=pointer]:
                - generic [ref=e699]: 
                - text: Add to cart
            - generic [ref=e700]:
              - heading "Rs. 3000" [level=2] [ref=e701]
              - paragraph [ref=e702]: Cotton Silk Hand Block Print Saree
              - generic [ref=e703] [cursor=pointer]:
                - generic [ref=e704]: 
                - text: Add to cart
          - list [ref=e706]:
            - listitem [ref=e707]:
              - link " View Product" [ref=e708] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e709]: 
                - text: View Product
        - generic [ref=e711]:
          - generic [ref=e712]:
            - generic [ref=e713]:
              - img "ecommerce website products" [ref=e714]
              - heading "Rs. 3500" [level=2] [ref=e715]
              - paragraph [ref=e716]: Rust Red Linen Saree
              - generic [ref=e717] [cursor=pointer]:
                - generic [ref=e718]: 
                - text: Add to cart
            - generic [ref=e719]:
              - heading "Rs. 3500" [level=2] [ref=e720]
              - paragraph [ref=e721]: Rust Red Linen Saree
              - generic [ref=e722] [cursor=pointer]:
                - generic [ref=e723]: 
                - text: Add to cart
          - list [ref=e725]:
            - listitem [ref=e726]:
              - link " View Product" [ref=e727] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e728]: 
                - text: View Product
        - generic [ref=e730]:
          - generic [ref=e731]:
            - generic [ref=e732]:
              - img "ecommerce website products" [ref=e733]
              - heading "Rs. 5000" [level=2] [ref=e734]
              - paragraph [ref=e735]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e736] [cursor=pointer]:
                - generic [ref=e737]: 
                - text: Add to cart
            - generic [ref=e738]:
              - heading "Rs. 5000" [level=2] [ref=e739]
              - paragraph [ref=e740]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e741] [cursor=pointer]:
                - generic [ref=e742]: 
                - text: Add to cart
          - list [ref=e744]:
            - listitem [ref=e745]:
              - link " View Product" [ref=e746] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e747]: 
                - text: View Product
        - generic [ref=e749]:
          - generic [ref=e750]:
            - generic [ref=e751]:
              - img "ecommerce website products" [ref=e752]
              - heading "Rs. 1400" [level=2] [ref=e753]
              - paragraph [ref=e754]: Lace Top For Women
              - generic [ref=e755] [cursor=pointer]:
                - generic [ref=e756]: 
                - text: Add to cart
            - generic [ref=e757]:
              - heading "Rs. 1400" [level=2] [ref=e758]
              - paragraph [ref=e759]: Lace Top For Women
              - generic [ref=e760] [cursor=pointer]:
                - generic [ref=e761]: 
                - text: Add to cart
          - list [ref=e763]:
            - listitem [ref=e764]:
              - link " View Product" [ref=e765] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e766]: 
                - text: View Product
        - generic [ref=e768]:
          - generic [ref=e769]:
            - generic [ref=e770]:
              - img "ecommerce website products" [ref=e771]
              - heading "Rs. 1389" [level=2] [ref=e772]
              - paragraph [ref=e773]:
                - text: GRAPHIC DESIGN MEN
                - link "T SHIRT" [ref=e774] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e775]
                  - text: T SHIRT
                - text: "- BLUE"
                - link "Software testing certifications" [ref=e777] [cursor=pointer]:
                  - img [ref=e779]
                  - text: Software testing certifications
              - generic [ref=e781] [cursor=pointer]:
                - generic [ref=e782]: 
                - text: Add to cart
            - generic [ref=e783]:
              - heading "Rs. 1389" [level=2] [ref=e784]
              - paragraph [ref=e785]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e786] [cursor=pointer]:
                - generic [ref=e787]: 
                - text: Add to cart
          - list [ref=e789]:
            - listitem [ref=e790]:
              - link " View Product" [ref=e791] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e792]: 
                - text: View Product
      - generic [ref=e793]:
        - heading "recommended items" [level=2] [ref=e794]
        - generic [ref=e795]:
          - generic [ref=e796]:
            - text:   
            - generic:
              - generic [ref=e800]:
                - img "ecommerce website products" [ref=e801]
                - heading "Rs. 1500" [level=2] [ref=e802]
                - paragraph [ref=e803]: Stylish Dress
                - generic [ref=e804] [cursor=pointer]:
                  - generic [ref=e805]: 
                  - text: Add to cart
              - generic [ref=e809]:
                - img "ecommerce website products" [ref=e810]
                - heading "Rs. 600" [level=2] [ref=e811]
                - paragraph [ref=e812]: Winter Top
                - generic [ref=e813] [cursor=pointer]:
                  - generic [ref=e814]: 
                  - text: Add to cart
              - generic [ref=e818]:
                - img "ecommerce website products" [ref=e819]
                - heading "Rs. 400" [level=2] [ref=e820]
                - paragraph [ref=e821]: Summer White Top
                - generic [ref=e822] [cursor=pointer]:
                  - generic [ref=e823]: 
                  - text: Add to cart
          - link "" [ref=e824] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e825]: 
          - link "" [ref=e826] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e827]: 
  - insertion [ref=e829]
  - contentinfo [ref=e831]:
    - generic [ref=e836]:
      - heading "Subscription" [level=2] [ref=e837]
      - generic [ref=e838]:
        - textbox "Your email address" [ref=e839]
        - button "" [ref=e840] [cursor=pointer]:
          - generic [ref=e841]: 
        - paragraph [ref=e842]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e846]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | import { LoginPage } from '../../pageObjects/LoginPage';
  3  | import { signupData } from '../testdata/SigupData';
  4  | import {DashboardPage} from '../../pageObjects/DashboardPage';
  5  | import { CartPage } from '../../pageObjects/CartPage';
  6  | import { CheckOutPage } from '../../pageObjects/CheckOutPage';
  7  | import { PlaceOrderpage } from '../../pageObjects/PlaceOrderPage';
  8  | import { cardData } from '../testdata/CardData';
  9  | import { OrderPlacedPage } from '../../pageObjects/OrderPlacedPage';
  10 | import { cardDataex } from '../testdata/CardExData'
  11 | 
  12 | const normalizeText = (value: string | null | undefined): string =>
  13 |     value?.replace(/\s+/g, ' ').trim() ?? '';
  14 | 
  15 | 
  16 | 
  17 | test.describe('Cart Product Added', () => {
  18 |     test.beforeEach(async ({ page })=>{
  19 |         console.log("CardData is"+cardDataex.validCardData.CardName);
  20 |     const validUser = signupData.validUser;
  21 |         await page.goto('https://automationexercise.com/login');
  22 |         const loginPage = new LoginPage(page);
  23 |         const dashboardPage = new DashboardPage(page);
  24 |         const isLoginTextVisible = await loginPage.verifyLoginPage();
  25 |         test.expect(isLoginTextVisible).toBeTruthy();
  26 |         await loginPage.fillLoginEmail(validUser.email);
  27 |         await loginPage.fillLoginPassword(validUser.password);
  28 |         await loginPage.clickLoginButton();
  29 |         const homePageLinkColor = await dashboardPage.verifyHomePageLinkOrangeColor();
  30 |         test.expect(homePageLinkColor).toBe('rgb(255, 165, 0)');
  31 |     })
  32 | 
  33 |     test('Verify Cart Product Added', async ({ page }) => {
  34 |         const validCarddata=cardData.validCartData;
  35 |         const dashboardPage = new DashboardPage(page);
  36 |          const checkOutPage = new CheckOutPage(page);
  37 |          const orderPlacedPage=new OrderPlacedPage(page);
  38 |          const placeOrder=new PlaceOrderpage(page);
  39 |         const productNames =await dashboardPage.getAllProductNames();
  40 |         console.log('Product Names:', productNames);
  41 |         await dashboardPage.clickonCartButtonByProductName('Stylish Dress');
  42 |         await page.waitForTimeout(2000);
  43 |         const cartModalText = await dashboardPage.getCartAddedModalText();
> 44 |         test.expect(cartModalText).toBeTruthy();
     |                                    ^ Error: expect(received).toBeTruthy()
  45 |         await dashboardPage.clickOnCartAddedModalContinueButton();
  46 |         await dashboardPage.clickOnCartPageLink();
  47 |         const cartPage = new CartPage(page);
  48 |         await cartPage.verifyCartPageHeader();
  49 |         const tableElements = await cartPage.getTableElements();
  50 |         console.log('Table Elements:', tableElements);
  51 |         test.expect(tableElements).toContain('Stylish Dress');
  52 |         await cartPage.clickOnCheckoutButton();
  53 |         await page.waitForTimeout(2000);
  54 |         const isCheckoutPageVisible = await checkOutPage.verifyCheckoutPageHeader();
  55 |         test.expect(isCheckoutPageVisible).toBeTruthy();
  56 |         const billingDetails = await checkOutPage.getBillingDetails();
  57 |         console.log('Billing Details:', billingDetails);
  58 |         const firstLastName = await checkOutPage.getFirstLastName();
  59 |         console.log('First Last Name:', firstLastName);
  60 |         test.expect(normalizeText(firstLastName)).toBe(signupData.validUser.title+'. ' +signupData.validUser.firstName+' '+signupData.validUser.lastName); 
  61 |         const address1Address2 = await checkOutPage.getAddress1Address2();
  62 |         console.log('Address1 Address2:', address1Address2);
  63 |         test.expect(normalizeText(address1Address2)).toBe(normalizeText(signupData.validUser.address));
  64 |             const cityStateZipcode = await checkOutPage.getCityStateZipcode();
  65 |             console.log('City State Zipcode:', cityStateZipcode);
  66 |             const normalizedCityStateZip = normalizeText(cityStateZipcode);
  67 |             test.expect(normalizedCityStateZip).toBe(signupData.validUser.city + ' ' + signupData.validUser.state + ' ' + signupData.validUser.zip);
  68 |             const mobileNumber = await checkOutPage.getMobileNumber();
  69 |             test.expect(normalizeText(mobileNumber)).toBe(signupData.validUser.MobileNumber);
  70 |             const checkoutElements = await checkOutPage.getAllTableElements();
  71 |             console.log('Checkout Elements:', checkoutElements);
  72 |             test.expect(checkoutElements).toEqual(tableElements);
  73 |             await checkOutPage.clickOnPlaceOrder();
  74 |             const paymentHeader=await placeOrder.verifyPaymentHeader();
  75 |             test.expect(paymentHeader).toEqual("Payment");
  76 |             await placeOrder.fillCardName(validCarddata.CardName);
  77 |             await placeOrder.fillCardNumber(validCarddata.CardNumber);
  78 |             await placeOrder.fillCVC(validCarddata.CVC);
  79 |             await placeOrder.fillCardMonth(validCarddata.ExpMonth);
  80 |             await placeOrder.fillCardYear(validCarddata.ExpYear);
  81 |             await placeOrder.clickOnPayConfirmButton();
  82 |             await page.waitForTimeout(2000);
  83 |             await orderPlacedPage.verifyOrderPlacedHeaderVisible();
  84 |             await orderPlacedPage.clickonContinueButton();
  85 |             await page.waitForTimeout(2000);
  86 |             await dashboardPage.verifyHomePageLinkOrangeColor();
  87 |             await dashboardPage.clickOnCartPageLink();
  88 |             await cartPage.verifyCartPageHeader();
  89 |             await cartPage.verifyEmptyCartText();
  90 | 
  91 |         
  92 |     });
  93 | });
  94 | 
```