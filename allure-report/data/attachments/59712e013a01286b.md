# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Cart_Product_Added.spec.ts >> Cart Product Added >> Verify Cart Product Added
- Location: tests/DashboardTest/UI_Cart_Product_Added.spec.ts:31:9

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
            - text: Logged in as Charlene Sawayn V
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
          - paragraph [ref=e56]: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
          - link "Test Cases" [ref=e57] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=e58]
          - link "APIs list for practice" [ref=e59] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=e60]
        - img "demo website for practice" [ref=e62]
    - link "" [ref=e63] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e64]: 
    - link "" [ref=e65] [cursor=pointer]:
      - /url: "#slider-carousel"
      - generic [ref=e66]: 
  - generic [ref=e69]:
    - generic [ref=e71]:
      - heading "Category" [level=2] [ref=e72]
      - generic [ref=e73]:
        - heading " Women" [level=4] [ref=e76]:
          - link " Women" [ref=e77] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e79]: 
            - text: Women
        - heading " Men" [level=4] [ref=e82]:
          - link " Men" [ref=e83] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e85]: 
            - text: Men
        - heading " Kids" [level=4] [ref=e88]:
          - link " Kids" [ref=e89] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e91]: 
            - text: Kids
      - generic [ref=e92]:
        - heading "Brands" [level=2] [ref=e93]
        - list [ref=e95]:
          - listitem [ref=e96]:
            - link "(6) Polo" [ref=e97] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e98]: (6)
              - text: Polo
          - listitem [ref=e99]:
            - link "(5) H&M" [ref=e100] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e101]: (5)
              - text: H&M
          - listitem [ref=e102]:
            - link "(5) Madame" [ref=e103] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e104]: (5)
              - text: Madame
          - listitem [ref=e105]:
            - link "(3) Mast & Harbour" [ref=e106] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e107]: (3)
              - text: Mast & Harbour
          - listitem [ref=e108]:
            - link "(4) Babyhug" [ref=e109] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e110]: (4)
              - text: Babyhug
          - listitem [ref=e111]:
            - link "(3) Allen Solly Junior" [ref=e112] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e113]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e114]:
            - link "(3) Kookie Kids" [ref=e115] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e116]: (3)
              - text: Kookie Kids
          - listitem [ref=e117]:
            - link "(5) Biba" [ref=e118] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e119]: (5)
              - text: Biba
    - generic [ref=e120]:
      - generic [ref=e121]:
        - heading "Features Items" [level=2] [ref=e122]
        - generic [ref=e124]:
          - generic [ref=e125]:
            - generic [ref=e126]:
              - img "ecommerce website products" [ref=e127]
              - heading "Rs. 500" [level=2] [ref=e128]
              - paragraph [ref=e129]: Blue Top
              - generic [ref=e130] [cursor=pointer]:
                - generic [ref=e131]: 
                - text: Add to cart
            - generic [ref=e133]:
              - heading "Rs. 500" [level=2] [ref=e134]
              - paragraph [ref=e135]: Blue Top
              - generic [ref=e136] [cursor=pointer]:
                - generic [ref=e137]: 
                - text: Add to cart
          - list [ref=e139]:
            - listitem [ref=e140]:
              - link " View Product" [ref=e141] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e142]: 
                - text: View Product
        - generic [ref=e144]:
          - generic [ref=e145]:
            - generic [ref=e146]:
              - img "ecommerce website products" [ref=e147]
              - heading "Rs. 400" [level=2] [ref=e148]
              - paragraph [ref=e149]: Men Tshirt
              - generic [ref=e150] [cursor=pointer]:
                - generic [ref=e151]: 
                - text: Add to cart
            - generic [ref=e152]:
              - heading "Rs. 400" [level=2] [ref=e153]
              - paragraph [ref=e154]: Men Tshirt
              - generic [ref=e155] [cursor=pointer]:
                - generic [ref=e156]: 
                - text: Add to cart
          - list [ref=e158]:
            - listitem [ref=e159]:
              - link " View Product" [ref=e160] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e161]: 
                - text: View Product
        - generic [ref=e163]:
          - generic [ref=e164]:
            - generic [ref=e165]:
              - img "ecommerce website products" [ref=e166]
              - heading "Rs. 1000" [level=2] [ref=e167]
              - paragraph [ref=e168]: Sleeveless Dress
              - generic [ref=e169] [cursor=pointer]:
                - generic [ref=e170]: 
                - text: Add to cart
            - generic [ref=e171]:
              - heading "Rs. 1000" [level=2] [ref=e172]
              - paragraph [ref=e173]: Sleeveless Dress
              - generic [ref=e174] [cursor=pointer]:
                - generic [ref=e175]: 
                - text: Add to cart
          - list [ref=e177]:
            - listitem [ref=e178]:
              - link " View Product" [ref=e179] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e180]: 
                - text: View Product
        - generic [ref=e182]:
          - generic [ref=e183]:
            - generic [ref=e184]:
              - img "ecommerce website products" [ref=e185]
              - heading "Rs. 1500" [level=2] [ref=e186]
              - paragraph [ref=e187]: Stylish Dress
              - generic [ref=e188] [cursor=pointer]:
                - generic [ref=e189]: 
                - text: Add to cart
            - generic [ref=e190]:
              - heading "Rs. 1500" [level=2] [ref=e191]
              - paragraph [ref=e192]: Stylish Dress
              - generic [ref=e193] [cursor=pointer]:
                - generic [ref=e194]: 
                - text: Add to cart
          - list [ref=e196]:
            - listitem [ref=e197]:
              - link " View Product" [ref=e198] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e199]: 
                - text: View Product
        - generic [ref=e201]:
          - generic [ref=e202]:
            - generic [ref=e203]:
              - img "ecommerce website products" [ref=e204]
              - heading "Rs. 600" [level=2] [ref=e205]
              - paragraph [ref=e206]: Winter Top
              - generic [ref=e207] [cursor=pointer]:
                - generic [ref=e208]: 
                - text: Add to cart
            - generic [ref=e209]:
              - heading "Rs. 600" [level=2] [ref=e210]
              - paragraph [ref=e211]: Winter Top
              - generic [ref=e212] [cursor=pointer]:
                - generic [ref=e213]: 
                - text: Add to cart
          - list [ref=e215]:
            - listitem [ref=e216]:
              - link " View Product" [ref=e217] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e218]: 
                - text: View Product
        - generic [ref=e220]:
          - generic [ref=e221]:
            - generic [ref=e222]:
              - img "ecommerce website products" [ref=e223]
              - heading "Rs. 400" [level=2] [ref=e224]
              - paragraph [ref=e225]: Summer White Top
              - generic [ref=e226] [cursor=pointer]:
                - generic [ref=e227]: 
                - text: Add to cart
            - generic [ref=e228]:
              - heading "Rs. 400" [level=2] [ref=e229]
              - paragraph [ref=e230]: Summer White Top
              - generic [ref=e231] [cursor=pointer]:
                - generic [ref=e232]: 
                - text: Add to cart
          - list [ref=e234]:
            - listitem [ref=e235]:
              - link " View Product" [ref=e236] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e237]: 
                - text: View Product
        - generic [ref=e239]:
          - generic [ref=e240]:
            - generic [ref=e241]:
              - img "ecommerce website products" [ref=e242]
              - heading "Rs. 1000" [level=2] [ref=e243]
              - paragraph [ref=e244]: Madame Top For Women
              - generic [ref=e245] [cursor=pointer]:
                - generic [ref=e246]: 
                - text: Add to cart
            - generic [ref=e247]:
              - heading "Rs. 1000" [level=2] [ref=e248]
              - paragraph [ref=e249]: Madame Top For Women
              - generic [ref=e250] [cursor=pointer]:
                - generic [ref=e251]: 
                - text: Add to cart
          - list [ref=e253]:
            - listitem [ref=e254]:
              - link " View Product" [ref=e255] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e256]: 
                - text: View Product
        - generic [ref=e258]:
          - generic [ref=e259]:
            - generic [ref=e260]:
              - img "ecommerce website products" [ref=e261]
              - heading "Rs. 700" [level=2] [ref=e262]
              - paragraph [ref=e263]: Fancy Green Top
              - generic [ref=e264] [cursor=pointer]:
                - generic [ref=e265]: 
                - text: Add to cart
            - generic [ref=e266]:
              - heading "Rs. 700" [level=2] [ref=e267]
              - paragraph [ref=e268]: Fancy Green Top
              - generic [ref=e269] [cursor=pointer]:
                - generic [ref=e270]: 
                - text: Add to cart
          - list [ref=e272]:
            - listitem [ref=e273]:
              - link " View Product" [ref=e274] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e275]: 
                - text: View Product
        - generic [ref=e277]:
          - generic [ref=e278]:
            - generic [ref=e279]:
              - img "ecommerce website products" [ref=e280]
              - heading "Rs. 499" [level=2] [ref=e281]
              - paragraph [ref=e282]: Sleeves Printed Top - White
              - generic [ref=e283] [cursor=pointer]:
                - generic [ref=e284]: 
                - text: Add to cart
            - generic [ref=e285]:
              - heading "Rs. 499" [level=2] [ref=e286]
              - paragraph [ref=e287]: Sleeves Printed Top - White
              - generic [ref=e288] [cursor=pointer]:
                - generic [ref=e289]: 
                - text: Add to cart
          - list [ref=e291]:
            - listitem [ref=e292]:
              - link " View Product" [ref=e293] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e294]: 
                - text: View Product
        - generic [ref=e296]:
          - generic [ref=e297]:
            - generic [ref=e298]:
              - img "ecommerce website products" [ref=e299]
              - heading "Rs. 359" [level=2] [ref=e300]
              - paragraph [ref=e301]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e302] [cursor=pointer]:
                - generic [ref=e303]: 
                - text: Add to cart
            - generic [ref=e304]:
              - heading "Rs. 359" [level=2] [ref=e305]
              - paragraph [ref=e306]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e307] [cursor=pointer]:
                - generic [ref=e308]: 
                - text: Add to cart
          - list [ref=e310]:
            - listitem [ref=e311]:
              - link " View Product" [ref=e312] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e313]: 
                - text: View Product
        - generic [ref=e315]:
          - generic [ref=e316]:
            - generic [ref=e317]:
              - img "ecommerce website products" [ref=e318]
              - heading "Rs. 278" [level=2] [ref=e319]
              - paragraph [ref=e320]: Frozen Tops For Kids
              - generic [ref=e321] [cursor=pointer]:
                - generic [ref=e322]: 
                - text: Add to cart
            - generic [ref=e323]:
              - heading "Rs. 278" [level=2] [ref=e324]
              - paragraph [ref=e325]: Frozen Tops For Kids
              - generic [ref=e326] [cursor=pointer]:
                - generic [ref=e327]: 
                - text: Add to cart
          - list [ref=e329]:
            - listitem [ref=e330]:
              - link " View Product" [ref=e331] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e332]: 
                - text: View Product
        - generic [ref=e334]:
          - generic [ref=e335]:
            - generic [ref=e336]:
              - img "ecommerce website products" [ref=e337]
              - heading "Rs. 679" [level=2] [ref=e338]
              - paragraph [ref=e339]: Full Sleeves Top Cherry - Pink
              - generic [ref=e340] [cursor=pointer]:
                - generic [ref=e341]: 
                - text: Add to cart
            - generic [ref=e342]:
              - heading "Rs. 679" [level=2] [ref=e343]
              - paragraph [ref=e344]: Full Sleeves Top Cherry - Pink
              - generic [ref=e345] [cursor=pointer]:
                - generic [ref=e346]: 
                - text: Add to cart
          - list [ref=e348]:
            - listitem [ref=e349]:
              - link " View Product" [ref=e350] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e351]: 
                - text: View Product
        - generic [ref=e353]:
          - generic [ref=e354]:
            - generic [ref=e355]:
              - img "ecommerce website products" [ref=e356]
              - heading "Rs. 315" [level=2] [ref=e357]
              - paragraph [ref=e358]: Printed Off Shoulder Top - White
              - generic [ref=e359] [cursor=pointer]:
                - generic [ref=e360]: 
                - text: Add to cart
            - generic [ref=e361]:
              - heading "Rs. 315" [level=2] [ref=e362]
              - paragraph [ref=e363]: Printed Off Shoulder Top - White
              - generic [ref=e364] [cursor=pointer]:
                - generic [ref=e365]: 
                - text: Add to cart
          - list [ref=e367]:
            - listitem [ref=e368]:
              - link " View Product" [ref=e369] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e370]: 
                - text: View Product
        - generic [ref=e372]:
          - generic [ref=e373]:
            - generic [ref=e374]:
              - img "ecommerce website products" [ref=e375]
              - heading "Rs. 478" [level=2] [ref=e376]
              - paragraph [ref=e377]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e378] [cursor=pointer]:
                - generic [ref=e379]: 
                - text: Add to cart
            - generic [ref=e380]:
              - heading "Rs. 478" [level=2] [ref=e381]
              - paragraph [ref=e382]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e383] [cursor=pointer]:
                - generic [ref=e384]: 
                - text: Add to cart
          - list [ref=e386]:
            - listitem [ref=e387]:
              - link " View Product" [ref=e388] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e389]: 
                - text: View Product
        - generic [ref=e391]:
          - generic [ref=e392]:
            - generic [ref=e393]:
              - img "ecommerce website products" [ref=e394]
              - heading "Rs. 1200" [level=2] [ref=e395]
              - paragraph [ref=e396]: Little Girls Mr. Panda Shirt
              - generic [ref=e397] [cursor=pointer]:
                - generic [ref=e398]: 
                - text: Add to cart
            - generic [ref=e399]:
              - heading "Rs. 1200" [level=2] [ref=e400]
              - paragraph [ref=e401]: Little Girls Mr. Panda Shirt
              - generic [ref=e402] [cursor=pointer]:
                - generic [ref=e403]: 
                - text: Add to cart
          - list [ref=e405]:
            - listitem [ref=e406]:
              - link " View Product" [ref=e407] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e408]: 
                - text: View Product
        - generic [ref=e410]:
          - generic [ref=e411]:
            - generic [ref=e412]:
              - img "ecommerce website products" [ref=e413]
              - heading "Rs. 1050" [level=2] [ref=e414]
              - paragraph [ref=e415]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e416] [cursor=pointer]:
                - generic [ref=e417]: 
                - text: Add to cart
            - generic [ref=e418]:
              - heading "Rs. 1050" [level=2] [ref=e419]
              - paragraph [ref=e420]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e421] [cursor=pointer]:
                - generic [ref=e422]: 
                - text: Add to cart
          - list [ref=e424]:
            - listitem [ref=e425]:
              - link " View Product" [ref=e426] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e427]: 
                - text: View Product
        - generic [ref=e429]:
          - generic [ref=e430]:
            - generic [ref=e431]:
              - img "ecommerce website products" [ref=e432]
              - heading "Rs. 1190" [level=2] [ref=e433]
              - paragraph [ref=e434]: Cotton Mull Embroidered Dress
              - generic [ref=e435] [cursor=pointer]:
                - generic [ref=e436]: 
                - text: Add to cart
            - generic [ref=e437]:
              - heading "Rs. 1190" [level=2] [ref=e438]
              - paragraph [ref=e439]: Cotton Mull Embroidered Dress
              - generic [ref=e440] [cursor=pointer]:
                - generic [ref=e441]: 
                - text: Add to cart
          - list [ref=e443]:
            - listitem [ref=e444]:
              - link " View Product" [ref=e445] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e446]: 
                - text: View Product
        - generic [ref=e448]:
          - generic [ref=e449]:
            - generic [ref=e450]:
              - img "ecommerce website products" [ref=e451]
              - heading "Rs. 1530" [level=2] [ref=e452]
              - paragraph [ref=e453]: Blue Cotton Indie Mickey Dress
              - generic [ref=e454] [cursor=pointer]:
                - generic [ref=e455]: 
                - text: Add to cart
            - generic [ref=e456]:
              - heading "Rs. 1530" [level=2] [ref=e457]
              - paragraph [ref=e458]: Blue Cotton Indie Mickey Dress
              - generic [ref=e459] [cursor=pointer]:
                - generic [ref=e460]: 
                - text: Add to cart
          - list [ref=e462]:
            - listitem [ref=e463]:
              - link " View Product" [ref=e464] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e465]: 
                - text: View Product
        - generic [ref=e467]:
          - generic [ref=e468]:
            - generic [ref=e469]:
              - img "ecommerce website products" [ref=e470]
              - heading "Rs. 1600" [level=2] [ref=e471]
              - paragraph [ref=e472]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e473] [cursor=pointer]:
                - generic [ref=e474]: 
                - text: Add to cart
            - generic [ref=e475]:
              - heading "Rs. 1600" [level=2] [ref=e476]
              - paragraph [ref=e477]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e478] [cursor=pointer]:
                - generic [ref=e479]: 
                - text: Add to cart
          - list [ref=e481]:
            - listitem [ref=e482]:
              - link " View Product" [ref=e483] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e484]: 
                - text: View Product
        - generic [ref=e486]:
          - generic [ref=e487]:
            - generic [ref=e488]:
              - img "ecommerce website products" [ref=e489]
              - heading "Rs. 1100" [level=2] [ref=e490]
              - paragraph [ref=e491]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e492] [cursor=pointer]:
                - generic [ref=e493]: 
                - text: Add to cart
            - generic [ref=e494]:
              - heading "Rs. 1100" [level=2] [ref=e495]
              - paragraph [ref=e496]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e497] [cursor=pointer]:
                - generic [ref=e498]: 
                - text: Add to cart
          - list [ref=e500]:
            - listitem [ref=e501]:
              - link " View Product" [ref=e502] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e503]: 
                - text: View Product
        - generic [ref=e505]:
          - generic [ref=e506]:
            - generic [ref=e507]:
              - img "ecommerce website products" [ref=e508]
              - heading "Rs. 849" [level=2] [ref=e509]
              - paragraph [ref=e510]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e511] [cursor=pointer]:
                - generic [ref=e512]: 
                - text: Add to cart
            - generic [ref=e513]:
              - heading "Rs. 849" [level=2] [ref=e514]
              - paragraph [ref=e515]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e516] [cursor=pointer]:
                - generic [ref=e517]: 
                - text: Add to cart
          - list [ref=e519]:
            - listitem [ref=e520]:
              - link " View Product" [ref=e521] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e522]: 
                - text: View Product
        - generic [ref=e524]:
          - generic [ref=e525]:
            - generic [ref=e526]:
              - img "ecommerce website products" [ref=e527]
              - heading "Rs. 1299" [level=2] [ref=e528]
              - paragraph [ref=e529]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e530] [cursor=pointer]:
                - generic [ref=e531]: 
                - text: Add to cart
            - generic [ref=e532]:
              - heading "Rs. 1299" [level=2] [ref=e533]
              - paragraph [ref=e534]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e535] [cursor=pointer]:
                - generic [ref=e536]: 
                - text: Add to cart
          - list [ref=e538]:
            - listitem [ref=e539]:
              - link " View Product" [ref=e540] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e541]: 
                - text: View Product
        - generic [ref=e543]:
          - generic [ref=e544]:
            - generic [ref=e545]:
              - img "ecommerce website products"
              - heading "Rs. 1000" [level=2] [ref=e546]
              - paragraph [ref=e547]: Green Side Placket Detail T-Shirt
              - generic [ref=e548] [cursor=pointer]:
                - generic [ref=e549]: 
                - text: Add to cart
            - generic [ref=e550]:
              - heading "Rs. 1000" [level=2] [ref=e551]
              - paragraph [ref=e552]: Green Side Placket Detail T-Shirt
              - generic [ref=e553] [cursor=pointer]:
                - generic [ref=e554]: 
                - text: Add to cart
          - list [ref=e556]:
            - listitem [ref=e557]:
              - link " View Product" [ref=e558] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e559]: 
                - text: View Product
        - generic [ref=e561]:
          - generic [ref=e562]:
            - generic [ref=e563]:
              - img "ecommerce website products" [ref=e564]
              - heading "Rs. 1500" [level=2] [ref=e565]
              - paragraph [ref=e566]: Premium Polo T-Shirts
              - generic [ref=e567] [cursor=pointer]:
                - generic [ref=e568]: 
                - text: Add to cart
            - generic [ref=e569]:
              - heading "Rs. 1500" [level=2] [ref=e570]
              - paragraph [ref=e571]: Premium Polo T-Shirts
              - generic [ref=e572] [cursor=pointer]:
                - generic [ref=e573]: 
                - text: Add to cart
          - list [ref=e575]:
            - listitem [ref=e576]:
              - link " View Product" [ref=e577] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e578]: 
                - text: View Product
        - generic [ref=e580]:
          - generic [ref=e581]:
            - generic [ref=e582]:
              - img "ecommerce website products" [ref=e583]
              - heading "Rs. 850" [level=2] [ref=e584]
              - paragraph [ref=e585]: Pure Cotton Neon Green Tshirt
              - generic [ref=e586] [cursor=pointer]:
                - generic [ref=e587]: 
                - text: Add to cart
            - generic [ref=e588]:
              - heading "Rs. 850" [level=2] [ref=e589]
              - paragraph [ref=e590]: Pure Cotton Neon Green Tshirt
              - generic [ref=e591] [cursor=pointer]:
                - generic [ref=e592]: 
                - text: Add to cart
          - list [ref=e594]:
            - listitem [ref=e595]:
              - link " View Product" [ref=e596] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e597]: 
                - text: View Product
        - generic [ref=e599]:
          - generic [ref=e600]:
            - generic [ref=e601]:
              - img "ecommerce website products" [ref=e602]
              - heading "Rs. 799" [level=2] [ref=e603]
              - paragraph [ref=e604]: Soft Stretch Jeans
              - generic [ref=e605] [cursor=pointer]:
                - generic [ref=e606]: 
                - text: Add to cart
            - generic [ref=e607]:
              - heading "Rs. 799" [level=2] [ref=e608]
              - paragraph [ref=e609]: Soft Stretch Jeans
              - generic [ref=e610] [cursor=pointer]:
                - generic [ref=e611]: 
                - text: Add to cart
          - list [ref=e613]:
            - listitem [ref=e614]:
              - link " View Product" [ref=e615] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e616]: 
                - text: View Product
        - generic [ref=e618]:
          - generic [ref=e619]:
            - generic [ref=e620]:
              - img "ecommerce website products" [ref=e621]
              - heading "Rs. 1200" [level=2] [ref=e622]
              - paragraph [ref=e623]: Regular Fit Straight Jeans
              - generic [ref=e624] [cursor=pointer]:
                - generic [ref=e625]: 
                - text: Add to cart
            - generic [ref=e626]:
              - heading "Rs. 1200" [level=2] [ref=e627]
              - paragraph [ref=e628]: Regular Fit Straight Jeans
              - generic [ref=e629] [cursor=pointer]:
                - generic [ref=e630]: 
                - text: Add to cart
          - list [ref=e632]:
            - listitem [ref=e633]:
              - link " View Product" [ref=e634] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e635]: 
                - text: View Product
        - generic [ref=e637]:
          - generic [ref=e638]:
            - generic [ref=e639]:
              - img "ecommerce website products" [ref=e640]
              - heading "Rs. 1400" [level=2] [ref=e641]
              - paragraph [ref=e642]: Grunt Blue Slim Fit Jeans
              - generic [ref=e643] [cursor=pointer]:
                - generic [ref=e644]: 
                - text: Add to cart
            - generic [ref=e645]:
              - heading "Rs. 1400" [level=2] [ref=e646]
              - paragraph [ref=e647]: Grunt Blue Slim Fit Jeans
              - generic [ref=e648] [cursor=pointer]:
                - generic [ref=e649]: 
                - text: Add to cart
          - list [ref=e651]:
            - listitem [ref=e652]:
              - link " View Product" [ref=e653] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e654]: 
                - text: View Product
        - generic [ref=e656]:
          - generic [ref=e657]:
            - generic [ref=e658]:
              - img "ecommerce website products" [ref=e659]
              - heading "Rs. 2300" [level=2] [ref=e660]
              - paragraph [ref=e661]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e662] [cursor=pointer]:
                - generic [ref=e663]: 
                - text: Add to cart
            - generic [ref=e664]:
              - heading "Rs. 2300" [level=2] [ref=e665]
              - paragraph [ref=e666]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e667] [cursor=pointer]:
                - generic [ref=e668]: 
                - text: Add to cart
          - list [ref=e670]:
            - listitem [ref=e671]:
              - link " View Product" [ref=e672] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e673]: 
                - text: View Product
        - generic [ref=e675]:
          - generic [ref=e676]:
            - generic [ref=e677]:
              - img "ecommerce website products" [ref=e678]
              - heading "Rs. 3000" [level=2] [ref=e679]
              - paragraph [ref=e680]: Cotton Silk Hand Block Print Saree
              - generic [ref=e681] [cursor=pointer]:
                - generic [ref=e682]: 
                - text: Add to cart
            - generic [ref=e683]:
              - heading "Rs. 3000" [level=2] [ref=e684]
              - paragraph [ref=e685]: Cotton Silk Hand Block Print Saree
              - generic [ref=e686] [cursor=pointer]:
                - generic [ref=e687]: 
                - text: Add to cart
          - list [ref=e689]:
            - listitem [ref=e690]:
              - link " View Product" [ref=e691] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e692]: 
                - text: View Product
        - generic [ref=e694]:
          - generic [ref=e695]:
            - generic [ref=e696]:
              - img "ecommerce website products" [ref=e697]
              - heading "Rs. 3500" [level=2] [ref=e698]
              - paragraph [ref=e699]: Rust Red Linen Saree
              - generic [ref=e700] [cursor=pointer]:
                - generic [ref=e701]: 
                - text: Add to cart
            - generic [ref=e702]:
              - heading "Rs. 3500" [level=2] [ref=e703]
              - paragraph [ref=e704]: Rust Red Linen Saree
              - generic [ref=e705] [cursor=pointer]:
                - generic [ref=e706]: 
                - text: Add to cart
          - list [ref=e708]:
            - listitem [ref=e709]:
              - link " View Product" [ref=e710] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e711]: 
                - text: View Product
        - generic [ref=e713]:
          - generic [ref=e714]:
            - generic [ref=e715]:
              - img "ecommerce website products" [ref=e716]
              - heading "Rs. 5000" [level=2] [ref=e717]
              - paragraph [ref=e718]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e719] [cursor=pointer]:
                - generic [ref=e720]: 
                - text: Add to cart
            - generic [ref=e721]:
              - heading "Rs. 5000" [level=2] [ref=e722]
              - paragraph [ref=e723]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e724] [cursor=pointer]:
                - generic [ref=e725]: 
                - text: Add to cart
          - list [ref=e727]:
            - listitem [ref=e728]:
              - link " View Product" [ref=e729] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e730]: 
                - text: View Product
        - generic [ref=e732]:
          - generic [ref=e733]:
            - generic [ref=e734]:
              - img "ecommerce website products" [ref=e735]
              - heading "Rs. 1400" [level=2] [ref=e736]
              - paragraph [ref=e737]: Lace Top For Women
              - generic [ref=e738] [cursor=pointer]:
                - generic [ref=e739]: 
                - text: Add to cart
            - generic [ref=e740]:
              - heading "Rs. 1400" [level=2] [ref=e741]
              - paragraph [ref=e742]: Lace Top For Women
              - generic [ref=e743] [cursor=pointer]:
                - generic [ref=e744]: 
                - text: Add to cart
          - list [ref=e746]:
            - listitem [ref=e747]:
              - link " View Product" [ref=e748] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e749]: 
                - text: View Product
        - generic [ref=e751]:
          - generic [ref=e752]:
            - generic [ref=e753]:
              - img "ecommerce website products" [ref=e754]
              - heading "Rs. 1389" [level=2] [ref=e755]
              - paragraph [ref=e756]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e757] [cursor=pointer]:
                - generic [ref=e758]: 
                - text: Add to cart
            - generic [ref=e759]:
              - heading "Rs. 1389" [level=2] [ref=e760]
              - paragraph [ref=e761]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e762] [cursor=pointer]:
                - generic [ref=e763]: 
                - text: Add to cart
          - list [ref=e765]:
            - listitem [ref=e766]:
              - link " View Product" [ref=e767] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e768]: 
                - text: View Product
      - generic [ref=e769]:
        - heading "recommended items" [level=2] [ref=e770]
        - generic [ref=e771]:
          - generic [ref=e772]:
            - text:   
            - generic:
              - generic [ref=e776]:
                - img "ecommerce website products" [ref=e777]
                - heading "Rs. 1500" [level=2] [ref=e778]
                - paragraph [ref=e779]: Stylish Dress
                - generic [ref=e780] [cursor=pointer]:
                  - generic [ref=e781]: 
                  - text: Add to cart
              - generic [ref=e785]:
                - img "ecommerce website products" [ref=e786]
                - heading "Rs. 600" [level=2] [ref=e787]
                - paragraph [ref=e788]: Winter Top
                - generic [ref=e789] [cursor=pointer]:
                  - generic [ref=e790]: 
                  - text: Add to cart
              - generic [ref=e794]:
                - img "ecommerce website products" [ref=e795]
                - heading "Rs. 400" [level=2] [ref=e796]
                - paragraph [ref=e797]: Summer White Top
                - generic [ref=e798] [cursor=pointer]:
                  - generic [ref=e799]: 
                  - text: Add to cart
          - link "" [ref=e800] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e801]: 
          - link "" [ref=e802] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
            - generic [ref=e803]: 
  - insertion [ref=e805]
  - contentinfo [ref=e807]:
    - generic [ref=e812]:
      - heading "Subscription" [level=2] [ref=e813]
      - generic [ref=e814]:
        - textbox "Your email address" [ref=e815]
        - button "" [ref=e816] [cursor=pointer]:
          - generic [ref=e817]: 
        - paragraph [ref=e818]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e822]: Copyright © 2021 All rights reserved
  - text: 
  - insertion [ref=e824]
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
  10 | 
  11 | const normalizeText = (value: string | null | undefined): string =>
  12 |     value?.replace(/\s+/g, ' ').trim() ?? '';
  13 | 
  14 | 
  15 | 
  16 | test.describe('Cart Product Added', () => {
  17 |     test.beforeEach(async ({ page })=>{
  18 |     const validUser = signupData.validUser;
  19 |         await page.goto('https://automationexercise.com/login');
  20 |         const loginPage = new LoginPage(page);
  21 |         const dashboardPage = new DashboardPage(page);
  22 |         const isLoginTextVisible = await loginPage.verifyLoginPage();
  23 |         test.expect(isLoginTextVisible).toBeTruthy();
  24 |         await loginPage.fillLoginEmail(validUser.email);
  25 |         await loginPage.fillLoginPassword(validUser.password);
  26 |         await loginPage.clickLoginButton();
  27 |         const homePageLinkColor = await dashboardPage.verifyHomePageLinkOrangeColor();
  28 |         test.expect(homePageLinkColor).toBe('rgb(255, 165, 0)');
  29 |     })
  30 | 
  31 |     test('Verify Cart Product Added', async ({ page }) => {
  32 |         const validCarddata=cardData.validCartData;
  33 |         const dashboardPage = new DashboardPage(page);
  34 |          const checkOutPage = new CheckOutPage(page);
  35 |          const orderPlacedPage=new OrderPlacedPage(page);
  36 |          const placeOrder=new PlaceOrderpage(page);
  37 |         const productNames =await dashboardPage.getAllProductNames();
  38 |         console.log('Product Names:', productNames);
  39 |         await dashboardPage.clickonCartButtonByProductName('Stylish Dress');
  40 |         await page.waitForTimeout(2000);
  41 |         const cartModalText = await dashboardPage.getCartAddedModalText();
> 42 |         test.expect(cartModalText).toBeTruthy();
     |                                    ^ Error: expect(received).toBeTruthy()
  43 |         await dashboardPage.clickOnCartAddedModalContinueButton();
  44 |         await dashboardPage.clickOnCartPageLink();
  45 |         const cartPage = new CartPage(page);
  46 |         await cartPage.verifyCartPageHeader();
  47 |         const tableElements = await cartPage.getTableElements();
  48 |         console.log('Table Elements:', tableElements);
  49 |         test.expect(tableElements).toContain('Stylish Dress');
  50 |         await cartPage.clickOnCheckoutButton();
  51 |         await page.waitForTimeout(2000);
  52 |         const isCheckoutPageVisible = await checkOutPage.verifyCheckoutPageHeader();
  53 |         test.expect(isCheckoutPageVisible).toBeTruthy();
  54 |         const billingDetails = await checkOutPage.getBillingDetails();
  55 |         console.log('Billing Details:', billingDetails);
  56 |         const firstLastName = await checkOutPage.getFirstLastName();
  57 |         console.log('First Last Name:', firstLastName);
  58 |         test.expect(normalizeText(firstLastName)).toBe(signupData.validUser.title+'. ' +signupData.validUser.firstName+' '+signupData.validUser.lastName); 
  59 |         const address1Address2 = await checkOutPage.getAddress1Address2();
  60 |         console.log('Address1 Address2:', address1Address2);
  61 |         test.expect(normalizeText(address1Address2)).toBe(normalizeText(signupData.validUser.address));
  62 |             const cityStateZipcode = await checkOutPage.getCityStateZipcode();
  63 |             console.log('City State Zipcode:', cityStateZipcode);
  64 |             const normalizedCityStateZip = normalizeText(cityStateZipcode);
  65 |             test.expect(normalizedCityStateZip).toBe(signupData.validUser.city + ' ' + signupData.validUser.state + ' ' + signupData.validUser.zip);
  66 |             const mobileNumber = await checkOutPage.getMobileNumber();
  67 |             test.expect(normalizeText(mobileNumber)).toBe(signupData.validUser.MobileNumber);
  68 |             const checkoutElements = await checkOutPage.getAllTableElements();
  69 |             console.log('Checkout Elements:', checkoutElements);
  70 |             test.expect(checkoutElements).toEqual(tableElements);
  71 |             await checkOutPage.clickOnPlaceOrder();
  72 |             const paymentHeader=await placeOrder.verifyPaymentHeader();
  73 |             test.expect(paymentHeader).toEqual("Payment");
  74 |             await placeOrder.fillCardName(validCarddata.CardName);
  75 |             await placeOrder.fillCardNumber(validCarddata.CardNumber);
  76 |             await placeOrder.fillCVC(validCarddata.CVC);
  77 |             await placeOrder.fillCardMonth(validCarddata.ExpMonth);
  78 |             await placeOrder.fillCardYear(validCarddata.ExpYear);
  79 |             await placeOrder.clickOnPayConfirmButton();
  80 |             await page.waitForTimeout(2000);
  81 |             await orderPlacedPage.verifyOrderPlacedHeaderVisible();
  82 |             await orderPlacedPage.clickonContinueButton();
  83 |             await page.waitForTimeout(2000);
  84 |             await dashboardPage.verifyHomePageLinkOrangeColor();
  85 |             await dashboardPage.clickOnCartPageLink();
  86 |             await cartPage.verifyCartPageHeader();
  87 |             await cartPage.verifyEmptyCartText();
  88 | 
  89 |         
  90 |     });
  91 | });
  92 | 
```